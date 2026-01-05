using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Notes.Api.Configurations;
using Notes.Api.Endpoints;
using Notes.Api.Infrastructure;
using Notes.Api.Infrastructure.Authorization;
using Notes.Api.Infrastructure.Swagger;
using Notes.Api.Services;
using Notes.Api.Services.Interfaces;
using Npgsql;
using OpenTelemetry.Metrics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;
using Serilog;
using System.Reflection;

namespace Notes.Api.Extensions;

public static class IServiceCollectionExtensions
{
    private const string ServiceName = "Note API";

    private static string? ServiceVersion => Assembly.GetExecutingAssembly().GetName().Version?.ToString();

    /// <summary>
    /// Configures the services for the application.
    /// </summary>
    public static IServiceCollection ConfigureServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddProblemDetails();

        services.ConfigureSwagger(configuration, ServiceName);
        services.ConfigureDatabase(configuration.GetConnectionString("Default"));
        services.ConfigureHealthChecks(configuration.GetConnectionString("Default"));

        // Services
        services.AddScoped<ILaneService, LaneService>();
        services.AddScoped<INoteService, NoteService>();

        services.Configure<ApiKeyAuthorizationConfig>(configuration.GetSection(ApiKeyAuthorizationConfig.OptionKey));

        services.AddAuthentication(options =>
        {
            options.DefaultAuthenticateScheme = "ApiKey";
            options.DefaultChallengeScheme = "ApiKey";
        })
        .AddScheme<AuthenticationSchemeOptions, ApiKeyAuthenticationHandler>("ApiKey", null);

        services.AddAuthorizationBuilder()
            .AddPolicy("ApiKeyPolicy", policy =>
                policy.RequireAuthenticatedUser());

        services.AddOpenApi();

        services.AddCors(options => options.AddPolicy("AllowUi", policy => policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod()));

        return services;
    }

    /// <summary>
    /// Configures the database connection for the application.
    /// </summary>
    /// <exception cref="InvalidOperationException">Database connection string is not set.</exception>
    public static IServiceCollection ConfigureDatabase(this IServiceCollection services, string? connectionString)
    {
        AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

        if (!string.IsNullOrWhiteSpace(connectionString))
        {
            NpgsqlDataSource dataSource = new NpgsqlDataSourceBuilder(connectionString)
                .EnableDynamicJson()
                .Build();

            services.AddDbContext<DatabaseContext>(options =>
                options.UseNpgsql(dataSource, options =>
                {
                    options.EnableRetryOnFailure(5, TimeSpan.FromSeconds(10), null);
                    options.UseQuerySplittingBehavior(QuerySplittingBehavior.SplitQuery);
                })
            );
        }

        return services;
    }

    /// <summary>
    /// Configures the health checks for the application.
    /// </summary>
    /// <exception cref="InvalidOperationException">Database connection string is not set.</exception>
    public static IServiceCollection ConfigureHealthChecks(this IServiceCollection services, string? connectionString)
    {
        services.AddHealthChecks()
            .AddCheck("api", () => HealthCheckResult.Healthy(), tags: ["self"]);

        if (!string.IsNullOrEmpty(connectionString))
        {
            services.AddHealthChecks()
                .AddNpgSql(connectionString, tags: ["services"]);
        }

        return services;
    }

    /// <summary>
    /// Configures the OpenTelemetry services for the application.
    /// </summary>
    public static IServiceCollection ConfigureOpenTelemetry(this IServiceCollection services, TelemetryConfig? telemetryConfig)
    {
        var excludedPaths = telemetryConfig?.UrlsToIgnore?.ToHashSet() ?? [];

        services.AddOpenTelemetry()
            .ConfigureResource(resource => resource.AddService(ServiceName, serviceVersion: ServiceVersion))
            .WithTracing(tracerProviderBuilder => tracerProviderBuilder
                 .AddAspNetCoreInstrumentation(options =>
                 {
                     // NOTE: Exclude paths from tracing
                     options.Filter = context =>
                     {
                         var path = context.Request.Path.ToString();
                         return !excludedPaths.Contains(path);
                     };
                 })
                .AddHttpClientInstrumentation()
                .AddNpgsql()
                .AddEntityFrameworkCoreInstrumentation())
            .WithMetrics(metricsProviderBuilder => metricsProviderBuilder
                .AddAspNetCoreInstrumentation()
                .AddHttpClientInstrumentation()
                .AddRuntimeInstrumentation()
                .AddPrometheusExporter());

        return services;
    }

    /// <summary>
    /// Configures the middleware and request pipeline.
    /// </summary>
    public static WebApplication ConfigureApplication(this WebApplication app)
    {
        var config = app.Configuration.GetSection(SwaggerConfig.OptionKey)
            .Get<SwaggerConfig>() ?? SwaggerConfig.Default();

        app.UseSwagger(options =>
        {
            options.RouteTemplate = "swagger/{documentName}/swagger.json";
            options.PreSerializeFilters.Add(
                (swaggerDoc, httpReq) =>
                    swaggerDoc.Servers = [
                        new()
                        {
                            Url = !string.IsNullOrEmpty(config.ServerUrl)
                                ? config.ServerUrl
                                : $"{httpReq.Scheme}://{httpReq.Host.Value}{httpReq.PathBase.Value}",
                        },
                    ]
            );
        });

        if (config.Enabled)
        {
            app.UseSwaggerUI();
        }

        if (app.Environment.IsDevelopment())
        {
            app.MapOpenApi();
        }

        app.UseExceptionHandler();
        app.UseStatusCodePages();

        app.UseRouting();

        app.UseCors("AllowUi");

        app.UseAuthentication();
        app.UseAuthorization();

        app.MapGet("/version", () => Results.Json(new { version = ServiceVersion }))
            .ExcludeFromDescription();

        app.UseHealthChecks("/health/live", new HealthCheckOptions { Predicate = hc => hc.Tags.Contains("self") });
        app.UseHealthChecks("/health/ready", new HealthCheckOptions { Predicate = hc => hc.Tags.Contains("services") });

        app.MapLanesEndpoints();
        app.MapNotesEndpoints();

        Log.Information("Application middleware pipeline configured.");

        return app;
    }
}

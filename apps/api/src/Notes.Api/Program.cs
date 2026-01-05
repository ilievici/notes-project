using Notes.Api.Configurations;
using Notes.Api.Extensions;
using OpenTelemetry.Metrics;
using OpenTelemetry.Trace;
using Serilog;

var builder = WebApplication.CreateBuilder(args);
builder.Host.UseSerilog((ctx, cfg) => cfg.ReadFrom.Configuration(ctx.Configuration));

var useOpenTelemetry = builder.Configuration.GetValue("ApplicationConfig:OpenTelemetry", true);
if (useOpenTelemetry)
{
    var telemetryConfig = new TelemetryConfig();
    builder.Configuration.GetSection(TelemetryConfig.OptionKey).Bind(telemetryConfig);

    builder.Services.ConfigureOpenTelemetry(telemetryConfig);

    builder.Logging.AddOpenTelemetry(options =>
    {
        options.IncludeScopes = true;
        options.IncludeFormattedMessage = true;
    });
}

Log.Information("Starting application configuration...");

builder.Services.ConfigureServices(builder.Configuration);

var app = builder.Build();
Log.Information("Application configuration completed successfully.");

app.ConfigureApplication();

app.Lifetime.ApplicationStarted.Register(() => Log.Information("Application started."));
app.Lifetime.ApplicationStopping.Register(() =>
{
    Log.Information("Application is shutting down.");
    Log.CloseAndFlush();
});

if (useOpenTelemetry)
{
    // Expose /metrics for Prometheus
    app.UseOpenTelemetryPrometheusScrapingEndpoint();
}

if (args.Contains("-migrate"))
{
    app.UpgradeDatabase();
}
else
{
    await app.RunAsync();
}

/// <summary>
/// The entry point for integration tests.
/// </summary>
public partial class Program
{
    protected Program() { }
}

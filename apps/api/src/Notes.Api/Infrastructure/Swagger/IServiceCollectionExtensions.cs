using Microsoft.OpenApi;
using Notes.Api.Infrastructure.Authorization;

namespace Notes.Api.Infrastructure.Swagger;

public static class IServiceCollectionExtensions
{
    /// <summary>
    /// Configures the Swagger services for the application.
    /// </summary>
    public static IServiceCollection ConfigureSwagger(this IServiceCollection services, IConfiguration configuration, string serviceName)
    {
        services.AddSwaggerGen(options =>
        {
            options.SwaggerDoc(name: "v1", new Microsoft.OpenApi.OpenApiInfo
            {
                Title = serviceName,
                Version = "1.0.0",
                Description = $"{serviceName} OpenAPI Specification",
            });

            var apiKeyOptions = configuration.GetSection(ApiKeyAuthorizationConfig.OptionKey)
                .Get<ApiKeyAuthorizationConfig>() ?? ApiKeyAuthorizationConfig.Default();

            options.AddSecurityDefinition("apiKeyAuth", GetApiKey(apiKeyOptions.HeaderName));

            var assembly = System.Reflection.Assembly.GetAssembly(typeof(Program));
            if (assembly != null)
            {
                // Set the comments path for the Swagger JSON and UI.
                var xmlFile = $"{assembly.GetName().Name}.xml";
                string? xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFile);
                options.IncludeXmlComments(xmlPath);
            }

            options.SupportNonNullableReferenceTypes();
        });

        return services;

        static OpenApiSecurityScheme GetApiKey(string headerName)
        {
            var securityScheme = new OpenApiSecurityScheme
            {
                In = ParameterLocation.Header,
                Type = SecuritySchemeType.ApiKey,
                Name = headerName,
                Scheme = "apikey",
                Description = $"To authorize use the {headerName} header name. Example: '{headerName} <<API-KEY>>'",
            };

            return securityScheme;
        }
    }
}

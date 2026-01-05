using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Notes.Api.Infrastructure;
using Notes.Api.Infrastructure.Authorization;

namespace Notes.Api.Tests;

public sealed class TestWebApplicationFactory : WebApplicationFactory<Program>
{
    public string ApiKeyHeader { get; } = "X-AuthApiKey";
    public string ApiKey { get; } = "test-api-key";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureTestServices(services =>
        {
            // Remove real database registration
            var descriptor = services.SingleOrDefault(d => d.ServiceType == typeof(DbContextOptions<DatabaseContext>));
            if (descriptor != null)
            {
                services.Remove(descriptor);
            }

            // Use an in-memory database
            services.AddDbContext<DatabaseContext>(options => options.UseInMemoryDatabase("TestDb"));

            // Inject test API Key configuration
            var testConfig = new ApiKeyAuthorizationConfig
            {
                HeaderName = ApiKeyHeader,
                Keys = [ApiKey]
            };

            services.Configure<ApiKeyAuthorizationConfig>(options =>
            {
                options.HeaderName = testConfig.HeaderName;
                options.Keys = testConfig.Keys;
            });
        });

        builder.UseEnvironment("Testing");
    }
}

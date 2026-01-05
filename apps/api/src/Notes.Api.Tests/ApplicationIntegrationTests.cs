namespace Notes.Api.Tests;

public class ApplicationIntegrationTests(
    TestWebApplicationFactory application) : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client = application.CreateClient();

    [Fact]
    public async Task Application_WhenStarted_ExposesHealthCheckLiveEndpoint()
    {
        // Arrange & Act
        var response = await _client.GetAsync("/health/live");

        // Assert
        response.EnsureSuccessStatusCode();

        // Verify that the response body is not empty 
        var body = await response.Content.ReadAsStringAsync();
        Assert.NotEmpty(body);

        // Verify that the response contains the word "Healthy"
        Assert.Contains("Healthy", body, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task Application_WhenStarted_ExposesHealthCheckReadyEndpoint()
    {
        // Arrange & Act
        var response = await _client.GetAsync("/health/ready");

        // Assert
        response.EnsureSuccessStatusCode();

        // Verify that the response body is not empty
        var body = await response.Content.ReadAsStringAsync();
        Assert.NotEmpty(body);

        // Verify that the response contains the word "Healthy"
        Assert.Contains("Healthy", body, StringComparison.OrdinalIgnoreCase);
    }
}

namespace Notes.Api.Configurations;

/// <summary>
/// OpenTelemetry configuration
/// </summary>
public class TelemetryConfig
{
    public const string OptionKey = "TelemetryConfig";

    /// <summary>
    /// Ignored URLs
    /// </summary>
    public string[]? UrlsToIgnore { get; set; } = [];

    internal static TelemetryConfig Default()
    {
        return new TelemetryConfig { UrlsToIgnore = [] };
    }
}

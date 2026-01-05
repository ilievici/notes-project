namespace Notes.Api.Configurations;

public sealed class SwaggerConfig
{
    public const string OptionKey = "SwaggerConfig";

    /// <summary>
    ///  Gets or sets the Server URL that will be used by Swagger to make the requests.
    /// </summary>
    /// <remarks>
    /// This override is useful where the NGINX proxy is used.
    /// </remarks>
    public string? ServerUrl { get; set; }

    /// <summary>
    /// Gets or sets the visibility for Swagger OpenAPI
    /// </summary>
    public bool Enabled { get; set; }

    public static SwaggerConfig Default()
    {
        return new SwaggerConfig
        {
            Enabled = false,
        };
    }
}

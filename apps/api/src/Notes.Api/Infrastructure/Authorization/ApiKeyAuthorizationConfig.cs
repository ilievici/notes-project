using Microsoft.AspNetCore.Authentication;

namespace Notes.Api.Infrastructure.Authorization;

public sealed class ApiKeyAuthorizationConfig : AuthenticationSchemeOptions
{
    public const string OptionKey = "ApiKeyConfig";

    public string HeaderName { get; set; } = null!;
    public string[] Keys { get; set; } = [];

    public static ApiKeyAuthorizationConfig Default()
    {
        return new ApiKeyAuthorizationConfig
        {
            HeaderName = "X-AuthApiKey",
        };
    }
}

using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Testing;
using NSubstitute.Exceptions;

namespace Notes.Api.Tests.Extensions;

public static class LoggerExtensions
{
    public static void VerifyWasCalled<TType>(this FakeLogger<TType> fakeLogger, LogLevel logLevel, string message)
    {
        var hasLog = fakeLogger.Collector.GetSnapshot()
            .Any(s => s.Level == logLevel && s.Message.Contains(message, StringComparison.OrdinalIgnoreCase));

        if (!hasLog)
        {
            throw new ReceivedCallsException($"Expected log entry with level [{logLevel}] and message containing '{message}' not found.");
        }
    }
}

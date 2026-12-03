using System.Runtime.CompilerServices;
using Microsoft.Extensions.Logging;

namespace backend.Utilities;

public static class LoggerExtensions
{
    public static void LogMethodInfo(
        this ILogger logger,
        string message,
        [CallerMemberName] string methodName = "")
    {
        logger.LogInformation("[{MethodName}] {Message}", methodName, message);
    }

    public static void LogMethodWarn(
        this ILogger logger,
        string message,
        [CallerMemberName] string methodName = "")
    {
        logger.LogWarning("[{MethodName}] {Message}", methodName, message);
    }

    public static void LogMethodError(
        this ILogger logger,
        Exception ex,
        string message,
        [CallerMemberName] string methodName = "")
    {
        logger.LogError(ex, "[{MethodName}] {Message}", methodName, message);
    }

    public static void LogMethodDebug(
        this ILogger logger,
        string message,
        [CallerMemberName] string methodName = "")
    {
        logger.LogDebug("[{MethodName}] {Message}", methodName, message);
    }
}
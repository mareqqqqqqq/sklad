using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace Warehouse.Api.Common.Exceptions;

public class GlobalExceptionHandler : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        var (statusCode, title) = exception switch
        {
            NotFoundException => (StatusCodes.Status404NotFound, "Не найдено"),
            ConflictException => (StatusCodes.Status409Conflict, "Конфликт"), 
            UnauthorizedException => (StatusCodes.Status401Unauthorized, "Не авторизован"),
            _ => (StatusCodes.Status500InternalServerError, "Внутренняя ошибка сервера")
        };

        httpContext.Response.StatusCode = statusCode; 
        
        await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = statusCode, 
            Title = title, 
            Detail = statusCode == StatusCodes.Status500InternalServerError
                ? "Произошла непредвиденная ошибка"
                : exception.Message
        }, cancellationToken);

        return true;
    }
}
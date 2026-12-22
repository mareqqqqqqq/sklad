namespace Warehouse.Api.Common.Exceptions;

// бросаем когда операцая противоречит тому что уже есть в бд(409)
public class ConflictException : Exception
{
    public ConflictException(string message) : base(message)
    {
        
    }
}
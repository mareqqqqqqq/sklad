namespace Warehouse.Api.Common.Exceptions;

// бросаем когда ничего не найдено
public class NotFoundException : Exception
{
    public NotFoundException(string message) : base(message)
    {
        
    }
}
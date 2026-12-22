
namespace Warehouse.Api.Features.WarehouseLayout;

public interface IWarehouseLayoutService
{
    public Task<WarehouseLayoutDto> GetLayoutAsync();
}
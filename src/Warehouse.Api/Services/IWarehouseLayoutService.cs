using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface IWarehouseLayoutService
{
    public Task<WarehouseLayoutDto> GetLayoutAsync();
}
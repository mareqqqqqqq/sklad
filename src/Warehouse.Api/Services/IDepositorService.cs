using Warehouse.Api.Dtos; 

namespace Warehouse.Api.Services;


public interface IDepositorService
{
    Task<DepositorDto> CreateAsync(CreateDepositorDto dto);
    Task<DepositorDto?> GetByInnAsync(string Inn);
}
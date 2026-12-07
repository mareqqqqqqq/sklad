using Warehouse.Api.Dtos; 

namespace Warehouse.Api.Services;


public interface IDepositorService
{
    Task<DepositorDto> CreateAsync(CreateDepositorDto dto);
    Task<DepositorDto?> GetByInnAsync(string Inn);
    Task<List<DepositorDto>> GetAllDepositorsAsync();
    Task<bool> DeleteDepositorAsync(string inn);
}
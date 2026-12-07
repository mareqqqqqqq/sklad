using Warehouse.Api.Dtos; 

namespace Warehouse.Api.Services;


public interface IDepositorService
{
    Task<DepositorDto> CreateAsync(CreateDepositorDto dto);
    Task<DepositorDto> GetByInnAsync(string inn);
    Task<List<DepositorDto>> GetAllDepositorsAsync();
    Task DeleteDepositorAsync(string inn);
}
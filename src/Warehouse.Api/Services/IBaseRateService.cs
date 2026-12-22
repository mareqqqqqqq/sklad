using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface IBaseRateService
{
    Task<BaseRateDto> CreateAsync(CreateBaseRateDto dto);
    Task<List<BaseRateDto>> GetAllAsync();
    Task<BaseRateDto> GetByCodeAsync(int baseRateCode);
}

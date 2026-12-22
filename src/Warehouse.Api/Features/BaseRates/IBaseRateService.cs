
namespace Warehouse.Api.Features.BaseRates;

public interface IBaseRateService
{
    Task<BaseRateDto> CreateAsync(CreateBaseRateDto dto);
    Task<List<BaseRateDto>> GetAllAsync();
    Task<BaseRateDto> GetByCodeAsync(int baseRateCode);
}

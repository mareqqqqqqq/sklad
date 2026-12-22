
namespace Warehouse.Api.Features.StorageModes;

public interface IStorageModeService
{
    Task<StorageModeDto> CreateAsync(CreateStorageModeDto dto);
    Task<List<StorageModeDto>> GetAllAsync();
    Task<StorageModeDto> GetByCodeAsync(int storageModeCode);
}

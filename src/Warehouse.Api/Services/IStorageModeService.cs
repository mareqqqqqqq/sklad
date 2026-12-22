using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface IStorageModeService
{
    Task<StorageModeDto> CreateAsync(CreateStorageModeDto dto);
    Task<List<StorageModeDto>> GetAllAsync();
    Task<StorageModeDto> GetByCodeAsync(int storageModeCode);
}

using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface IPositionService
{
    Task<PositionDto> CreateAsync(CreatePositionDto dto);
    Task<List<PositionDto>> GetAllAsync();
    Task<PositionDto> GetByCodeAsync(int positionCode);
}

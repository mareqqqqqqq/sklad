
namespace Warehouse.Api.Features.Positions;

public interface IPositionService
{
    Task<PositionDto> CreateAsync(CreatePositionDto dto);
    Task<List<PositionDto>> GetAllAsync();
    Task<PositionDto> GetByCodeAsync(int positionCode);
}

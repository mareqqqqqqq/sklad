using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface ICellTypeService
{
    Task<CellTypeDto> CreateAsync(CreateCellTypeDto dto);
    Task<List<CellTypeDto>> GetAllAsync();
    Task<CellTypeDto> GetByCodeAsync(int cellTypeCode);
}

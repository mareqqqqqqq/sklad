using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Data;
using Warehouse.Api.Dtos;
using Warehouse.Api.Exceptions;
using Warehouse.Api.Models;

namespace Warehouse.Api.Services;

public class CellTypeService : ICellTypeService
{
    private readonly ApplicationDbContext _context;

    public CellTypeService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<CellTypeDto> CreateAsync(CreateCellTypeDto dto)
    {
        var exists = await _context.CellTypes.AnyAsync(t => t.Name == dto.Name);

        if (exists)
        {
            throw new ConflictException($"Тип ячейки с названием «{dto.Name}» уже существует");
        }

        var cellType = new CellType
        {
            Name = dto.Name,
            MaxLength = dto.MaxLength!.Value,
            MaxWidth = dto.MaxWidth!.Value,
            MaxHeight = dto.MaxHeight!.Value,
            LoadCapacity = dto.LoadCapacity!.Value,
            Kind = dto.Kind!.Value
        };

        _context.CellTypes.Add(cellType);
        await _context.SaveChangesAsync();

        return new CellTypeDto
        {
            CellTypeCode = cellType.CellTypeCode,
            Name = cellType.Name,
            MaxLength = cellType.MaxLength,
            MaxWidth = cellType.MaxWidth,
            MaxHeight = cellType.MaxHeight,
            LoadCapacity = cellType.LoadCapacity,
            Kind = cellType.Kind
        };
    }

    public async Task<List<CellTypeDto>> GetAllAsync()
    {
        return await _context.CellTypes
            .OrderBy(t => t.CellTypeCode)
            .Select(t => new CellTypeDto
            {
                CellTypeCode = t.CellTypeCode,
                Name = t.Name,
                MaxLength = t.MaxLength,
                MaxWidth = t.MaxWidth,
                MaxHeight = t.MaxHeight,
                LoadCapacity = t.LoadCapacity,
                Kind = t.Kind
            })
            .ToListAsync();
    }

    public async Task<CellTypeDto> GetByCodeAsync(int cellTypeCode)
    {
        var cellType = await _context.CellTypes
            .Where(t => t.CellTypeCode == cellTypeCode)
            .Select(t => new CellTypeDto
            {
                CellTypeCode = t.CellTypeCode,
                Name = t.Name,
                MaxLength = t.MaxLength,
                MaxWidth = t.MaxWidth,
                MaxHeight = t.MaxHeight,
                LoadCapacity = t.LoadCapacity,
                Kind = t.Kind
            })
            .FirstOrDefaultAsync();

        if (cellType == null)
        {
            throw new NotFoundException($"Тип ячейки с кодом {cellTypeCode} не найден");
        }

        return cellType;
    }
}

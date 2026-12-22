using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Data;
using Warehouse.Api.Dtos;
using Warehouse.Api.Exceptions;
using Warehouse.Api.Models;

namespace Warehouse.Api.Services;

public class PositionService : IPositionService
{
    private readonly ApplicationDbContext _context;

    public PositionService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<PositionDto> CreateAsync(CreatePositionDto dto)
    {
        var exists = await _context.Positions.AnyAsync(p => p.Name == dto.Name);

        if (exists)
        {
            throw new ConflictException($"Должность с названием «{dto.Name}» уже существует");
        }

        var position = new Position
        {
            Name = dto.Name
        };

        _context.Positions.Add(position);
        await _context.SaveChangesAsync();

        return new PositionDto
        {
            PositionCode = position.PositionCode,
            Name = position.Name
        };
    }

    public async Task<List<PositionDto>> GetAllAsync()
    {
        return await _context.Positions
            .OrderBy(p => p.PositionCode)
            .Select(p => new PositionDto { PositionCode = p.PositionCode, Name = p.Name })
            .ToListAsync();
    }

    public async Task<PositionDto> GetByCodeAsync(int positionCode)
    {
        var position = await _context.Positions
            .Where(p => p.PositionCode == positionCode)
            .Select(p => new PositionDto { PositionCode = p.PositionCode, Name = p.Name })
            .FirstOrDefaultAsync();

        if (position == null)
        {
            throw new NotFoundException($"Должность с кодом {positionCode} не найдена");
        }

        return position;
    }
}

using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Data;
using Warehouse.Api.Dtos;
using Warehouse.Api.Exceptions;
using Warehouse.Api.Models;

namespace Warehouse.Api.Services;

public class StorageModeService : IStorageModeService
{
    private readonly ApplicationDbContext _context;

    public StorageModeService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<StorageModeDto> CreateAsync(CreateStorageModeDto dto)
    {
        var exists = await _context.StorageModes.AnyAsync(m => m.Name == dto.Name);

        if (exists)
        {
            throw new ConflictException($"Режим хранения с названием «{dto.Name}» уже существует");
        }

        var storageMode = new StorageMode
        {
            Name = dto.Name,
            MinTemperature = dto.MinTemperature!.Value,
            MaxTemperature = dto.MaxTemperature!.Value,
            MinHumidity = dto.MinHumidity!.Value,
            MaxHumidity = dto.MaxHumidity!.Value
        };

        _context.StorageModes.Add(storageMode);
        await _context.SaveChangesAsync();

        return new StorageModeDto
        {
            StorageModeCode = storageMode.StorageModeCode,
            Name = storageMode.Name,
            MinTemperature = storageMode.MinTemperature,
            MaxTemperature = storageMode.MaxTemperature,
            MinHumidity = storageMode.MinHumidity,
            MaxHumidity = storageMode.MaxHumidity
        };
    }

    public async Task<List<StorageModeDto>> GetAllAsync()
    {
        return await _context.StorageModes
            .OrderBy(m => m.StorageModeCode)
            .Select(m => new StorageModeDto
            {
                StorageModeCode = m.StorageModeCode,
                Name = m.Name,
                MinTemperature = m.MinTemperature,
                MaxTemperature = m.MaxTemperature,
                MinHumidity = m.MinHumidity,
                MaxHumidity = m.MaxHumidity
            })
            .ToListAsync();
    }

    public async Task<StorageModeDto> GetByCodeAsync(int storageModeCode)
    {
        var storageMode = await _context.StorageModes
            .Where(m => m.StorageModeCode == storageModeCode)
            .Select(m => new StorageModeDto
            {
                StorageModeCode = m.StorageModeCode,
                Name = m.Name,
                MinTemperature = m.MinTemperature,
                MaxTemperature = m.MaxTemperature,
                MinHumidity = m.MinHumidity,
                MaxHumidity = m.MaxHumidity
            })
            .FirstOrDefaultAsync();

        if (storageMode == null)
        {
            throw new NotFoundException($"Режим хранения с кодом {storageModeCode} не найден");
        }

        return storageMode;
    }
}

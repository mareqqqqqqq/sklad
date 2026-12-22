using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Data;
using Warehouse.Api.Dtos;
using Warehouse.Api.Exceptions;
using Warehouse.Api.Models;

namespace Warehouse.Api.Services;

public class BaseRateService : IBaseRateService
{
    private readonly ApplicationDbContext _context;

    public BaseRateService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<BaseRateDto> CreateAsync(CreateBaseRateDto dto)
    {
        var cellTypeCode = dto.CellTypeCode!.Value;
        var storageModeCode = dto.StorageModeCode!.Value;
        var startDate = dto.StartDate!.Value;

        var cellType = await _context.CellTypes.FirstOrDefaultAsync(t => t.CellTypeCode == cellTypeCode);

        if (cellType == null)
        {
            throw new NotFoundException($"Тип ячейки с кодом {cellTypeCode} не найден");
        }

        var storageMode = await _context.StorageModes.FirstOrDefaultAsync(m => m.StorageModeCode == storageModeCode);

        if (storageMode == null)
        {
            throw new NotFoundException($"Режим хранения с кодом {storageModeCode} не найден");
        }

        var exists = await _context.BaseRates.AnyAsync(r =>
            r.CellTypeCode == cellTypeCode &&
            r.StorageModeCode == storageModeCode &&
            r.StartDate == startDate);

        if (exists)
        {
            throw new ConflictException(
                $"Тариф для типа ячейки «{cellType.Name}» и режима хранения «{storageMode.Name}» с датой начала {startDate:dd.MM.yyyy} уже существует");
        }

        var baseRate = new BaseRate
        {
            CellTypeCode = cellTypeCode,
            StorageModeCode = storageModeCode,
            StartDate = startDate,
            EndDate = dto.EndDate,
            PricePerDay = dto.PricePerDay!.Value
        };

        _context.BaseRates.Add(baseRate);
        await _context.SaveChangesAsync();

        return new BaseRateDto
        {
            BaseRateCode = baseRate.BaseRateCode,
            CellTypeCode = baseRate.CellTypeCode,
            CellTypeName = cellType.Name,
            StorageModeCode = baseRate.StorageModeCode,
            StorageModeName = storageMode.Name,
            StartDate = baseRate.StartDate,
            EndDate = baseRate.EndDate,
            PricePerDay = baseRate.PricePerDay
        };
    }

    public async Task<List<BaseRateDto>> GetAllAsync()
    {
        return await _context.BaseRates
            .OrderBy(r => r.BaseRateCode)
            .Select(r => new BaseRateDto
            {
                BaseRateCode = r.BaseRateCode,
                CellTypeCode = r.CellTypeCode,
                CellTypeName = r.CellType.Name,
                StorageModeCode = r.StorageModeCode,
                StorageModeName = r.StorageMode.Name,
                StartDate = r.StartDate,
                EndDate = r.EndDate,
                PricePerDay = r.PricePerDay
            })
            .ToListAsync();
    }

    public async Task<BaseRateDto> GetByCodeAsync(int baseRateCode)
    {
        var baseRate = await _context.BaseRates
            .Where(r => r.BaseRateCode == baseRateCode)
            .Select(r => new BaseRateDto
            {
                BaseRateCode = r.BaseRateCode,
                CellTypeCode = r.CellTypeCode,
                CellTypeName = r.CellType.Name,
                StorageModeCode = r.StorageModeCode,
                StorageModeName = r.StorageMode.Name,
                StartDate = r.StartDate,
                EndDate = r.EndDate,
                PricePerDay = r.PricePerDay
            })
            .FirstOrDefaultAsync();

        if (baseRate == null)
        {
            throw new NotFoundException($"Базовый тариф с кодом {baseRateCode} не найден");
        }

        return baseRate;
    }
}

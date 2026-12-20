using Microsoft.EntityFrameworkCore;
using Microsoft.JSInterop.Infrastructure;

using Warehouse.Api.Data;
using Warehouse.Api.Dtos;
using Warehouse.Api.Exceptions;
using Warehouse.Api.Models;

namespace Warehouse.Api.Services;

public class AgreementService : IAgreementService
{
    private readonly ApplicationDbContext _context;

    public AgreementService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<AgreementDto> CreateAsync(CreateAgreementDto dto)
    {
        var exists = await _context.StorageAgreements.AnyAsync(a => a.AgreementNumber == dto.AgreementNumber);

        if (exists)
        {
            throw new ConflictException($"Договор с таким номером уже существует");
        }

        var depositor = await _context.Depositors.FirstOrDefaultAsync(d => d.Inn == dto.DepositorInn);

        if (depositor == null)
        {
            throw new NotFoundException($"Поклажедателя с таким ИНН не сущствует");
        }

        var agreement = new StorageAgreement
        {
            AgreementNumber = dto.AgreementNumber,
            DepositorInn = dto.DepositorInn,
            StartDate = dto.StartDate.Value,
            EndDate = dto.EndDate
        };

        _context.StorageAgreements.Add(agreement);
        await _context.SaveChangesAsync();

        return new AgreementDto
        {
            AgreementNumber = agreement.AgreementNumber,
            DepositorInn = agreement.DepositorInn,
            DepositorName = depositor.Name,
            StartDate = agreement.StartDate,
            EndDate = agreement.EndDate
        };
    }
    
    public async Task<List<AgreementDto>> GetAllAsync(string? depositorInn)
    {
        var query = _context.StorageAgreements.AsQueryable();

        if (depositorInn != null)
        {
            query = query.Where(a => a.DepositorInn == depositorInn);
        }

        return await query
            .OrderByDescending(a => a.StartDate)
            .Select(a => new AgreementDto
            {
                AgreementNumber = a.AgreementNumber,
                DepositorInn = a.DepositorInn,
                DepositorName = a.Depositor.Name,
                StartDate = a.StartDate,
                EndDate = a.EndDate
            })
            .ToListAsync();
    }
    
    public async Task<AgreementDto> GetByNumberAsync(string agreementNumber)
    {
        var agreement = await _context.StorageAgreements
            .Where(a => a.AgreementNumber == agreementNumber)
            .Select(a => new AgreementDto
            {
                AgreementNumber = a.AgreementNumber,
                DepositorInn = a.DepositorInn,
                DepositorName = a.Depositor.Name,
                StartDate = a.StartDate,
                EndDate = a.EndDate
            })
            .FirstOrDefaultAsync();

        if (agreement == null)
        {
            throw new NotFoundException($"Договор №{agreementNumber} не найден");
        }

        return agreement;
    }

}
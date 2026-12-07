using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Data; 
using Warehouse.Api.Dtos;
using Warehouse.Api.Models; 

namespace Warehouse.Api.Services;

public class DepositorService : IDepositorService
{
    private readonly ApplicationDbContext _context;

    public DepositorService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<DepositorDto> CreateAsync(CreateDepositorDto dto)
    {
        var exists = await _context.Depositors.AnyAsync(d => d.Inn == dto.Inn);

        if (exists)
        {
            throw new InvalidOperationException($"Клиент с ИНН {dto.Inn} уже существует");
        }

        var depositor = new Depositor
        {
            Inn = dto.Inn, 
            Name = dto.Name, 
            Address = dto.Address, 
            Phone = dto.Phone 
        };

        _context.Depositors.Add(depositor);
        await _context.SaveChangesAsync();
        return new DepositorDto
        {
            Inn = depositor.Inn, Name = depositor.Name, Address = depositor.Address, Phone = depositor.Phone
        };
    }

    public async Task<DepositorDto?> GetByInnAsync(string inn)
    {
        var depositor = await _context.Depositors.FirstOrDefaultAsync(d => d.Inn == inn);

        if (depositor == null)
        {
            return null;
        }

        return new DepositorDto
        {
            Inn = depositor.Inn, Name = depositor.Name, Address = depositor.Address, Phone = depositor.Phone
        };
    }

    public async Task<List<DepositorDto>> GetAllDepositorsAsync()
    {
        var depositors = await _context.Depositors
            .OrderBy(d => d.Inn)
            .Select(d => new DepositorDto { Inn = d.Inn, Name = d.Name, Address = d.Address, Phone = d.Phone })
            .ToListAsync();
        return depositors;
    }

    public async Task<bool> DeleteDepositorAsync(string inn)
    {
        var depositor = await _context.Depositors.FirstOrDefaultAsync(d => d.Inn == inn);
        
        if (depositor == null)
        {
            return false; 
        }

        var hasAgreements = await _context.StorageAgreements.AnyAsync(a => a.DepositorInn == depositor.Inn);

        if (hasAgreements)
        {
            throw new InvalidOperationException($"У клиента {depositor.Name} есть договоры, удалить нельзя");
        } 
        
        _context.Depositors.Remove(depositor);
        await _context.SaveChangesAsync();
        return true;
    }
}
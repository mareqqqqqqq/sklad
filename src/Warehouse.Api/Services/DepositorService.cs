using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Data; 
using Warehouse.Api.Dtos;
using Warehouse.Api.Models; 
using Warehouse.Api.Exceptions; 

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
            throw new ConflictException($"Клиент с ИНН {dto.Inn} уже существует"); 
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

    public async Task<DepositorDto> GetByInnAsync(string inn)
    {
        var depositor = await _context.Depositors.FirstOrDefaultAsync(d => d.Inn == inn);

        if (depositor == null)
        {
            throw new NotFoundException($"Клиент с ИНН {inn} не найден");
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

    public async Task DeleteDepositorAsync(string inn)
    {
        var depositor = await _context.Depositors.FirstOrDefaultAsync(d => d.Inn == inn);
        
        if (depositor == null)
        {
            throw new NotFoundException($"Поклажедатель с ИНН {inn} не найден");
        }

        var hasAgreements = await _context.StorageAgreements.AnyAsync(a => a.DepositorInn == depositor.Inn);

        if (hasAgreements)
        {
            throw new ConflictException($"У клиента c ИНН {inn} есть договоры, удалить нельзя");
        } 
        
        _context.Depositors.Remove(depositor);
        await _context.SaveChangesAsync();
    }
}
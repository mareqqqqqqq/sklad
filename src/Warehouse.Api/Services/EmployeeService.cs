using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Models; 
using Warehouse.Api.Exceptions;
using Warehouse.Api.Data;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public class EmployeeService : IEmployeeService
{
    private readonly ApplicationDbContext _context;

    public EmployeeService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<EmployeeDto> CreateAsync(CreateEmployeeDto dto)
    {
        var exists = await _context.Employees.AnyAsync(e => e.PersonnelNumber == dto.PersonnelNumber); 
        
        if (exists)
        {
            throw new ConflictException($"Сотрудник с табельным номером {dto.PersonnelNumber} уже существует");
        }

        var hireDate = dto.HireDate ?? DateOnly.FromDateTime(DateTime.Today);
        
        var employee = new Employee
        {
            PersonnelNumber = dto.PersonnelNumber,
            FullName = dto.FullName, 
            HireDate = hireDate 
        };

        _context.Employees.Add(employee);
        await _context.SaveChangesAsync();
        return new EmployeeDto
        {
            PersonnelNumber = employee.PersonnelNumber, 
            FullName = employee.FullName, 
            HireDate = employee.HireDate
        }; 
    }

    public async Task<List<EmployeeDto>> GetAllEmployeesAsync()
    {
        var employees = await _context.Employees
            .OrderBy(e => e.PersonnelNumber)
            .Select(e => new EmployeeDto { 
                PersonnelNumber = e.PersonnelNumber, 
                FullName = e.FullName, 
                HireDate = e.HireDate, 
                DismissalDate = e.DismissalDate })
            .ToListAsync();
        return employees;
    }

    public async Task<EmployeeDto> GetByPersonnelNumberAsync(string personnelNumber)
    {
        var employee = await _context.Employees.FirstOrDefaultAsync(e => e.PersonnelNumber == personnelNumber);

        if (employee == null)
        {
            throw new NotFoundException($"Сотрудник с табельным номером {personnelNumber} не найден");
        }

        return new EmployeeDto
        {
            PersonnelNumber = employee.PersonnelNumber,
            FullName = employee.FullName, 
            HireDate = employee.HireDate, 
            DismissalDate = employee.DismissalDate
        };
    }

    public async Task<EmployeeDto> UpdateAsync(string personnelNumber, UpdateEmployeeDto dto)
    {
        var employee = await _context.Employees.FirstOrDefaultAsync(e => e.PersonnelNumber == personnelNumber);

        if (employee == null)
        {
            throw new NotFoundException($"Сотрудник с табельным номером {personnelNumber} не найден");
        }

        if (dto.FullName != null)
        {
            employee.FullName = dto.FullName;
        }

        if (dto.HireDate != null)
        {
            employee.HireDate = dto.HireDate.Value;
        }

        await _context.SaveChangesAsync();

        return new EmployeeDto
        {
            PersonnelNumber = employee.PersonnelNumber,
            FullName = employee.FullName,
            HireDate = employee.HireDate,
            DismissalDate = employee.DismissalDate
        };
    }
}
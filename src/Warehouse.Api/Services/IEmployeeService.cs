using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;


public interface IEmployeeService
{
    Task<EmployeeDto> CreateAsync(CreateEmployeeDto dto);
    Task<List<EmployeeDto>> GetAllEmployeesAsync();
    Task<EmployeeDto> GetByPersonnelNumberAsync(string personnelNumber);
    Task<EmployeeDto> UpdateAsync(string personnelNumber, UpdateEmployeeDto dto);

}
using Warehouse.Api.Services; 
using Microsoft.AspNetCore.Mvc; 
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/employees")]
public class EmployeesController : ControllerBase
{
    private readonly IEmployeeService _service;

    public EmployeesController(IEmployeeService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<ActionResult<EmployeeDto>> Create(CreateEmployeeDto dto)
    {
        var employee = await _service.CreateAsync(dto);
        return Created($"/api/employees/{employee.PersonnelNumber}", employee);
    }

    [HttpGet]
    public async Task<ActionResult<List<EmployeeDto>>> GetAll()
    {
        var depositors = await _service.GetAllEmployeesAsync();
        return Ok(depositors);
    }

    [HttpGet("{personnelNumber}")]
    public async Task<ActionResult<EmployeeDto>> GetByPersonnelNumberAsync(string personnelNumber)
    {
        var employee = await _service.GetByPersonnelNumberAsync(personnelNumber);
        return Ok(employee);
    }

    [HttpPatch("{personnelNumber}")]
    public async Task<ActionResult<EmployeeDto>> UpdateAsync(UpdateEmployeeDto dto, string personnelNumber)
    {
        var employee = await _service.UpdateAsync(personnelNumber, dto);
        return Ok(employee);

    }
}
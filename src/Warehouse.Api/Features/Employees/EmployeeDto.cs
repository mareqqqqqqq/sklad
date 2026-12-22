using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.Employees;

public class EmployeeDto
{
    public string PersonnelNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public DateOnly HireDate { get; set; }
    public DateOnly? DismissalDate { get; set; }
}

public class CreateEmployeeDto
{
    [MaxLength(10)]
    public string PersonnelNumber { get; set; } = string.Empty;
    [MaxLength(150)]
    public string FullName { get; set; } = string.Empty; 
    public DateOnly? HireDate { get; set; }
}

public class UpdateEmployeeDto
{
    [MaxLength(150)]
    public string? FullName { get; set; }
    public DateOnly? HireDate { get; set; }
}
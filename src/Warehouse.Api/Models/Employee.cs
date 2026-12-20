namespace Warehouse.Api.Models;

public class Employee
{
    public string PersonnelNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public DateOnly HireDate { get; set; }
    public DateOnly? DismissalDate { get; set; }
    public string? PasswordHash { get; set; }
}
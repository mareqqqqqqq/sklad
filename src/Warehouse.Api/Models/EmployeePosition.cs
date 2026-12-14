namespace Warehouse.Api.Models;

public class EmployeePosition
{
    public string PersonnelNumber { get; set; } = string.Empty;
    public int PositionCode { get; set; } 
    public DateOnly AssignedDate { get; set; } 
    public DateOnly? RemovedDate { get; set; }
    public decimal Salary { get; set; }

    public Employee Employee { get; set; } = null!;
    public Position Position { get; set; } = null!;
}
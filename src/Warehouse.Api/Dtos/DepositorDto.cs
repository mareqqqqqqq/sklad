namespace Warehouse.Api.Dtos;

public class DepositorDto
{
    public string Inn { get; set; } = string.Empty; 
    public string Name { get; set; } = string.Empty; 
    public string Address { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty; 
}

public class CreateDepositorDto
{
    public string Inn { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty; 
}

public class UpdateDepositorDto
{
    public string? Inn { get; set; } 
    public string? Name { get; set; } 
    public string? Address { get; set; } 
    public string? Phone { get; set; }  
}
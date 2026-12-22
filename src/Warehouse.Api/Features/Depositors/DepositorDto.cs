using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.Depositors;

public class DepositorDto
{
    public string Inn { get; set; } = string.Empty; 
    public string Name { get; set; } = string.Empty; 
    public string Address { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty; 
}

public class CreateDepositorDto
{
    [Required]
    [RegularExpression(@"^(\d{10}|\d{12})$", ErrorMessage = "ИНН должен состоять из 10 или 12 цифр")]
    public string Inn { get; set; } = string.Empty;
    
    [MaxLength(200)]
    public string Name { get; set; } = string.Empty;
    
    [MaxLength(300)]
    public string Address { get; set; } = string.Empty;
    
    [MaxLength(20)]
    public string Phone { get; set; } = string.Empty; 
}

public class UpdateDepositorDto
{
    public string? Inn { get; set; } 
    public string? Name { get; set; } 
    public string? Address { get; set; } 
    public string? Phone { get; set; }  
}
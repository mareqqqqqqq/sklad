namespace Warehouse.Api.Models;

public class CellType
{
    public int CellTypeCode { get; set; }
    public string Name { get; set; } = string.Empty; 
    public int MaxLength { get; set; }
    public int MaxWidth { get; set; }
    public int MaxHeight { get; set; }
    public int LoadCapacity { get; set; }
    public CellKind Kind { get; set; } 
    
    
}
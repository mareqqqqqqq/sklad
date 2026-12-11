namespace Warehouse.Api.Models;

public class BaseRate
{
    public int BaseRateCode { get; set; }
    public int CellTypeCode { get; set; }
    public int StorageModeCode { get; set; }
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
    public decimal PricePerDay { get; set; }

    public CellType CellType { get; set; } = null!;
    public StorageMode StorageMode { get; set; } = null!;
}
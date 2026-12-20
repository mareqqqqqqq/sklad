namespace Warehouse.Api.Models;

public class Tier
{
    public string ZoneNumber { get; set; } = string.Empty;
    public int RowNumber { get; set; }
    public int RackNumber { get; set; }
    public int TierNumber { get; set; }
    public int CellLength { get; set; }
    public int CellDepth { get; set; }
    public int CellHeight { get; set; }
    public int CellLoadCapacity { get; set; }

    public Rack Rack { get; set; } = null!;
}

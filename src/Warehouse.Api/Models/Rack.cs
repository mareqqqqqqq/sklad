namespace Warehouse.Api.Models;

public class Rack
{
    public string ZoneNumber { get; set; } = string.Empty;
    public int RowNumber { get; set; }
    public int RackNumber { get; set; }
    public DateOnly? LastInspectionDate { get; set; }

    public Row Row { get; set; } = null!;
    public ICollection<Tier> Tiers { get; set; } = new List<Tier>();
}

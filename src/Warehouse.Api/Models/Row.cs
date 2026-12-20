namespace Warehouse.Api.Models;

public class Row
{
    public string ZoneNumber { get; set; } = string.Empty;
    public int RowNumber { get; set; }

    public Zone Zone { get; set; } = null!;
    public ICollection<Rack> Racks { get; set; } = new List<Rack>();
}

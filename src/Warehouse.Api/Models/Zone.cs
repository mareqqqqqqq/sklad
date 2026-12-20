namespace Warehouse.Api.Models;

public class Zone
{
    public string ZoneNumber { get; set; } = string.Empty;
    public int StorageModeCode { get; set; }
    public string Name { get; set; } = string.Empty;

    public StorageMode StorageMode { get; set; } = null!;
    public ICollection<Row> Rows { get; set; } = new List<Row>();
}

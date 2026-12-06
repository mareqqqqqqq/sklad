namespace Warehouse.Api.Models;

public class StorageMode
{
    public int StorageModeCode { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal MinTemperature { get; set; }
    public decimal MaxTemperature { get; set; }
    public int MinHumidity { get; set; }
    public int MaxHumidity { get; set; }
}
namespace Warehouse.Api.Features.WarehouseLayout;

public class WarehouseLayoutDto
{
    public List<ZoneLayoutDto> Zones { get; set; } = new List<ZoneLayoutDto>();
}

public class ZoneLayoutDto
{
    public string ZoneNumber { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public List<RowLayoutDto> Rows { get; set; } = new List<RowLayoutDto>();
}

public class RowLayoutDto
{
    public int RowNumber { get; set; }
    public List<RackLayoutDto> Racks { get; set; } = new List<RackLayoutDto>();
}

public class RackLayoutDto
{
    public int RackNumber { get; set; }
    public List<TierLayoutDto> Tiers { get; set; } = new List<TierLayoutDto>();
}

public class TierLayoutDto
{
    public int TierNumber { get; set; }
    public int CellLength { get; set; }
    public int CellDepth { get; set; }
    public int CellHeight { get; set; }
    public int CellLoadCapacity { get; set; }
}

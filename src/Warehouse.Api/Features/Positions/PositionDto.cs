using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.Positions;

public class PositionDto
{
    public int PositionCode { get; set; }
    public string Name { get; set; } = string.Empty;
}

public class CreatePositionDto
{
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
}

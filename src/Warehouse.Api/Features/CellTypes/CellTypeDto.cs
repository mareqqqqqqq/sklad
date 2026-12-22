using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Warehouse.Api.Models;

namespace Warehouse.Api.Features.CellTypes;

public class CellTypeDto
{
    public int CellTypeCode { get; set; }
    public string Name { get; set; } = string.Empty;
    public int MaxLength { get; set; }
    public int MaxWidth { get; set; }
    public int MaxHeight { get; set; }
    public int LoadCapacity { get; set; }

    [JsonConverter(typeof(JsonStringEnumConverter))]
    public CellKind Kind { get; set; }
}

public class CreateCellTypeDto
{
    [MaxLength(50)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [Range(1, int.MaxValue, ErrorMessage = "Максимальная длина должна быть больше 0")]
    public int? MaxLength { get; set; }

    [Required]
    [Range(1, int.MaxValue, ErrorMessage = "Максимальная ширина должна быть больше 0")]
    public int? MaxWidth { get; set; }

    [Required]
    [Range(1, int.MaxValue, ErrorMessage = "Максимальная высота должна быть больше 0")]
    public int? MaxHeight { get; set; }

    [Required]
    [Range(1, int.MaxValue, ErrorMessage = "Грузоподъёмность должна быть больше 0")]
    public int? LoadCapacity { get; set; }

    [Required]
    [EnumDataType(typeof(CellKind), ErrorMessage = "Вид ячейки должен быть Rack или Floor")]
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public CellKind? Kind { get; set; }
}

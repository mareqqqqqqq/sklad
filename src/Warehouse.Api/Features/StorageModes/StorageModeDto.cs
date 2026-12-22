using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.StorageModes;

public class StorageModeDto
{
    public int StorageModeCode { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal MinTemperature { get; set; }
    public decimal MaxTemperature { get; set; }
    public int MinHumidity { get; set; }
    public int MaxHumidity { get; set; }
}

public class CreateStorageModeDto : IValidatableObject
{
    [MaxLength(50)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [Range(-999.9, 999.9, ErrorMessage = "Температура должна быть от -999.9 до 999.9")]
    public decimal? MinTemperature { get; set; }

    [Required]
    [Range(-999.9, 999.9, ErrorMessage = "Температура должна быть от -999.9 до 999.9")]
    public decimal? MaxTemperature { get; set; }

    [Required]
    [Range(0, 100, ErrorMessage = "Влажность должна быть от 0 до 100")]
    public int? MinHumidity { get; set; }

    [Required]
    [Range(0, 100, ErrorMessage = "Влажность должна быть от 0 до 100")]
    public int? MaxHumidity { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (MinTemperature.HasValue && MaxTemperature.HasValue && MinTemperature.Value >= MaxTemperature.Value)
        {
            yield return new ValidationResult(
                $"Минимальная температура {MinTemperature.Value} должна быть меньше максимальной {MaxTemperature.Value}",
                new[] { nameof(MaxTemperature) });
        }

        if (MinHumidity.HasValue && MaxHumidity.HasValue && MinHumidity.Value >= MaxHumidity.Value)
        {
            yield return new ValidationResult(
                $"Минимальная влажность {MinHumidity.Value} должна быть меньше максимальной {MaxHumidity.Value}",
                new[] { nameof(MaxHumidity) });
        }
    }
}

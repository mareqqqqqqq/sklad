using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.BaseRates;

public class BaseRateDto
{
    public int BaseRateCode { get; set; }
    public int CellTypeCode { get; set; }
    public string CellTypeName { get; set; } = string.Empty;
    public int StorageModeCode { get; set; }
    public string StorageModeName { get; set; } = string.Empty;
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
    public decimal PricePerDay { get; set; }
}

public class CreateBaseRateDto : IValidatableObject
{
    [Required]
    public int? CellTypeCode { get; set; }

    [Required]
    public int? StorageModeCode { get; set; }

    [Required]
    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    [Required]
    [Range(0.01, 99999999.99, ErrorMessage = "Цена за день должна быть от 0.01 до 99999999.99")]
    public decimal? PricePerDay { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (StartDate.HasValue && EndDate.HasValue && EndDate.Value < StartDate.Value)
        {
            yield return new ValidationResult(
                $"Дата окончания {EndDate.Value:dd.MM.yyyy} не может быть раньше даты начала {StartDate.Value:dd.MM.yyyy}",
                new[] { nameof(EndDate) });
        }
    }
}

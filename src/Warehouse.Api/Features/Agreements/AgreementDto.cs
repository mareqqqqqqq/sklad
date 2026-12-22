using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.Agreements;

public class AgreementDto
{
    public string AgreementNumber { get; set; } = string.Empty;
    public string DepositorInn { get; set; } = string.Empty;
    public string DepositorName { get; set; } = string.Empty;
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
}

public class CreateAgreementDto : IValidatableObject
{
    [MaxLength(20)] 
    public string AgreementNumber { get; set; } = string.Empty;

    [RegularExpression(@"^(\d{10}|\d{12})$", ErrorMessage = "ИНН должен состоять из 10 или 12 цифр")]
    public string DepositorInn { get; set; } = string.Empty; 
    
    [Required]
    public DateOnly? StartDate { get; set; }
    
    public DateOnly? EndDate { get; set; }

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
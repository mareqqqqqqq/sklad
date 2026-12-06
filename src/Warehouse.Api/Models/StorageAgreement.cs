namespace Warehouse.Api.Models;

public class StorageAgreement
{
    public string AgreementNumber { get; set; } = string.Empty;
    public string DepositorInn { get; set; } = string.Empty;
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }

    public Depositor Depositor { get; set; } = null!;
}
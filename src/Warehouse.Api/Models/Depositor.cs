namespace Warehouse.Api.Models;

public class Depositor
{
    public string Inn { get; set; } = string.Empty; 
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;

    public ICollection<StorageAgreement> StorageAgreements { get; set; } = new List<StorageAgreement>(); 
}
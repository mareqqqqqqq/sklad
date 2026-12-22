
namespace Warehouse.Api.Features.Agreements;

public interface IAgreementService
{
    Task<AgreementDto> CreateAsync(CreateAgreementDto dto);
    Task<List<AgreementDto>> GetAllAsync(string depositorInn);
    Task<AgreementDto> GetByNumberAsync(string agreementNumber);
}
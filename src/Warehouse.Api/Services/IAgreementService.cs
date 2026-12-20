using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface IAgreementService
{
    Task<AgreementDto> CreateAsync(CreateAgreementDto dto);
    Task<List<AgreementDto>> GetAllAsync(string? depositorInn);
    Task<AgreementDto?> GetByNumberAsync(string agreementNumber);
}
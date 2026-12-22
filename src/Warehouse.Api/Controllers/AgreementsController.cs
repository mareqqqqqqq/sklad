using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/agreements")]
public class AgreementsController : ControllerBase
{
    private readonly IAgreementService _agreementService;

    public AgreementsController(IAgreementService service)
    {
        _agreementService = service;
    }

    [HttpPost]
    public async Task<ActionResult<AgreementDto>> Create(CreateAgreementDto dto)
    {
        var agreement = await _agreementService.CreateAsync(dto);
        return Created($"/api/agreements/{agreement.AgreementNumber}", agreement);
    }

    [HttpGet]
    public async Task<ActionResult<List<AgreementDto>>> GetAll([FromQuery] string? depositorInn)
    {
        var agreements = await _agreementService.GetAllAsync(depositorInn);
        return Ok(agreements);
    }

    [HttpGet("{agreementNumber}")]
    public async Task<ActionResult<AgreementDto>> GetByNumber(string agreementNumber)
    {
        var agreement = await _agreementService.GetByNumberAsync(agreementNumber);
        return Ok(agreement);
    }
}

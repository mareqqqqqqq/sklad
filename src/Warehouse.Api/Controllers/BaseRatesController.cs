using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/base-rates")]
public class BaseRatesController : ControllerBase
{
    private readonly IBaseRateService _baseRateService;

    public BaseRatesController(IBaseRateService service)
    {
        _baseRateService = service;
    }

    [HttpPost]
    public async Task<ActionResult<BaseRateDto>> Create(CreateBaseRateDto dto)
    {
        var baseRate = await _baseRateService.CreateAsync(dto);
        return Created($"/api/base-rates/{baseRate.BaseRateCode}", baseRate);
    }

    [HttpGet]
    public async Task<ActionResult<List<BaseRateDto>>> GetAll()
    {
        var baseRates = await _baseRateService.GetAllAsync();
        return Ok(baseRates);
    }

    [HttpGet("{baseRateCode:int}")]
    public async Task<ActionResult<BaseRateDto>> GetByCode(int baseRateCode)
    {
        var baseRate = await _baseRateService.GetByCodeAsync(baseRateCode);
        return Ok(baseRate);
    }
}

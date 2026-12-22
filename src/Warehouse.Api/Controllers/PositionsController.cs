using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/positions")]
public class PositionsController : ControllerBase
{
    private readonly IPositionService _positionService;

    public PositionsController(IPositionService service)
    {
        _positionService = service;
    }

    [HttpPost]
    public async Task<ActionResult<PositionDto>> Create(CreatePositionDto dto)
    {
        var position = await _positionService.CreateAsync(dto);
        return Created($"/api/positions/{position.PositionCode}", position);
    }

    [HttpGet]
    public async Task<ActionResult<List<PositionDto>>> GetAll()
    {
        var positions = await _positionService.GetAllAsync();
        return Ok(positions);
    }

    [HttpGet("{positionCode:int}")]
    public async Task<ActionResult<PositionDto>> GetByCode(int positionCode)
    {
        var position = await _positionService.GetByCodeAsync(positionCode);
        return Ok(position);
    }
}

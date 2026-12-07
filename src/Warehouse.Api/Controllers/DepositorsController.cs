using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/depositors")]
public class DepositorsController : ControllerBase
{
    private readonly IDepositorService _depositorService;

    public DepositorsController(IDepositorService service)
    {
        _depositorService = service;
    }

    [HttpPost]
    public async Task<ActionResult<DepositorDto>> Create(CreateDepositorDto dto)
    {
        var depositor = await _depositorService.CreateAsync(dto);
        return Created($"/api/depositors/{depositor.Inn}", depositor);
    }


    [HttpGet("{inn}")]
    public async Task<ActionResult<DepositorDto>> GetByInn(string inn)
    {
        var depositor = await _depositorService.GetByInnAsync(inn);

        if (depositor == null)
        {
            return NotFound();
        }
        return Ok(depositor);
    }

    [HttpGet]
    public async Task<ActionResult<List<DepositorDto>>> GetAllDepositorsAsync()
    {
        var depositors = await _depositorService.GetAllDepositorsAsync();
        return Ok(depositors);
    }

    [HttpDelete("{inn}")]
    public async Task<IActionResult> DeleteDepositorAsync(string inn)
    {
        var result = await _depositorService.DeleteDepositorAsync(inn);

        if (result == false)
        {
            return NotFound();
        }

        return NoContent(); 
    }


}
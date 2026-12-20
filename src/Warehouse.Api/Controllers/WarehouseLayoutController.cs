using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc; 
using Warehouse.Api.Dtos; 

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/layout")]
public class WarehouseLayoutController : ControllerBase
{
    private readonly IWarehouseLayoutService _service;

    public WarehouseLayoutController(IWarehouseLayoutService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<WarehouseLayoutDto>> GetLayoutAsync()
    {
        var layout = await _service.GetLayoutAsync();
        return Ok(layout);
    }
}
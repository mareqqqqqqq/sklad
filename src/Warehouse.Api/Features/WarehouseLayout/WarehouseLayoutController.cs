using Microsoft.AspNetCore.Mvc; 

namespace Warehouse.Api.Features.WarehouseLayout;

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
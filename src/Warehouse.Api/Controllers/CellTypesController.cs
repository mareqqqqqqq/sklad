using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/cell-types")]
public class CellTypesController : ControllerBase
{
    private readonly ICellTypeService _cellTypeService;

    public CellTypesController(ICellTypeService service)
    {
        _cellTypeService = service;
    }

    [HttpPost]
    public async Task<ActionResult<CellTypeDto>> Create(CreateCellTypeDto dto)
    {
        var cellType = await _cellTypeService.CreateAsync(dto);
        return Created($"/api/cell-types/{cellType.CellTypeCode}", cellType);
    }

    [HttpGet]
    public async Task<ActionResult<List<CellTypeDto>>> GetAll()
    {
        var cellTypes = await _cellTypeService.GetAllAsync();
        return Ok(cellTypes);
    }

    [HttpGet("{cellTypeCode:int}")]
    public async Task<ActionResult<CellTypeDto>> GetByCode(int cellTypeCode)
    {
        var cellType = await _cellTypeService.GetByCodeAsync(cellTypeCode);
        return Ok(cellType);
    }
}

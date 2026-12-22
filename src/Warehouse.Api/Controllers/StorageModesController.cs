using Warehouse.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Warehouse.Api.Dtos;

namespace Warehouse.Api.Controllers;

[ApiController]
[Route("api/storage-modes")]
public class StorageModesController : ControllerBase
{
    private readonly IStorageModeService _storageModeService;

    public StorageModesController(IStorageModeService service)
    {
        _storageModeService = service;
    }

    [HttpPost]
    public async Task<ActionResult<StorageModeDto>> Create(CreateStorageModeDto dto)
    {
        var storageMode = await _storageModeService.CreateAsync(dto);
        return Created($"/api/storage-modes/{storageMode.StorageModeCode}", storageMode);
    }

    [HttpGet]
    public async Task<ActionResult<List<StorageModeDto>>> GetAll()
    {
        var storageModes = await _storageModeService.GetAllAsync();
        return Ok(storageModes);
    }

    [HttpGet("{storageModeCode:int}")]
    public async Task<ActionResult<StorageModeDto>> GetByCode(int storageModeCode)
    {
        var storageMode = await _storageModeService.GetByCodeAsync(storageModeCode);
        return Ok(storageMode);
    }
}

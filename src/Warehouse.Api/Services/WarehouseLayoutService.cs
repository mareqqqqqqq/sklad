using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using Warehouse.Api.Dtos;
using Warehouse.Api.Data;

namespace Warehouse.Api.Services;

public class WarehouseLayoutService : IWarehouseLayoutService
{
    private readonly ApplicationDbContext _context;

    public WarehouseLayoutService(ApplicationDbContext context)
    {
        _context = context;
    }
    
    public async Task<WarehouseLayoutDto> GetLayoutAsync()
    {
        var zones = await _context.Zones
            .OrderBy(z => z.ZoneNumber)
            .Select(z => new ZoneLayoutDto
            {
                ZoneNumber = z.ZoneNumber,
                Name = z.Name,
                Rows = z.Rows
                    .OrderBy(r => r.RowNumber)
                    .Select(r => new RowLayoutDto
                    {
                        RowNumber = r.RowNumber,
                        Racks = r.Racks
                            .OrderBy(rack => rack.RackNumber)
                            .Select(rack => new RackLayoutDto
                            {
                                RackNumber = rack.RackNumber,
                                Tiers = rack.Tiers
                                    .OrderBy(t => t.TierNumber)
                                    .Select(t => new TierLayoutDto
                                    {
                                        TierNumber = t.TierNumber,
                                        CellLength = t.CellLength,
                                        CellDepth = t.CellDepth,
                                        CellHeight = t.CellHeight,
                                        CellLoadCapacity = t.CellLoadCapacity
                                    })
                                    .ToList()
                            })
                            .ToList()
                    })
                    .ToList()
            })
            .ToListAsync();

        return new WarehouseLayoutDto
        {
            Zones = zones
        };
    }
}
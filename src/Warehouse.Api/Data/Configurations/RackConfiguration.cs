using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class RackConfiguration : IEntityTypeConfiguration<Rack>
{
    public void Configure(EntityTypeBuilder<Rack> entity)
    {
        entity.HasKey(r => new { r.ZoneNumber, r.RowNumber, r.RackNumber });

        entity.Property(r => r.ZoneNumber).HasMaxLength(5);

        entity.HasOne(r => r.Row)
            .WithMany(row => row.Racks)
            .HasForeignKey(r => new { r.ZoneNumber, r.RowNumber })
            .OnDelete(DeleteBehavior.Restrict);

        entity.ToTable(table =>
        {
            table.HasCheckConstraint("ck_rack_number", "rack_number > 0");
        });
    }
}

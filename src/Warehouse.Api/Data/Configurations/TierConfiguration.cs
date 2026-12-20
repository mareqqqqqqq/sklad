using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class TierConfiguration : IEntityTypeConfiguration<Tier>
{
    public void Configure(EntityTypeBuilder<Tier> entity)
    {
        entity.HasKey(t => new { t.ZoneNumber, t.RowNumber, t.RackNumber, t.TierNumber });

        entity.Property(t => t.ZoneNumber).HasMaxLength(5);

        entity.HasOne(t => t.Rack)
            .WithMany(r => r.Tiers)
            .HasForeignKey(t => new { t.ZoneNumber, t.RowNumber, t.RackNumber })
            .OnDelete(DeleteBehavior.Restrict);

        entity.ToTable(table =>
        {
            table.HasCheckConstraint("ck_tier_number", "tier_number > 0");
            table.HasCheckConstraint("ck_tier_cell_size", "cell_length > 0 AND cell_depth > 0 AND cell_height > 0");
            table.HasCheckConstraint("ck_tier_cell_load_capacity", "cell_load_capacity > 0");
        });
    }
}

using Microsoft.EntityFrameworkCore.Metadata.Builders; 
using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class PositionConfiguration : IEntityTypeConfiguration<Position>
{
    public void Configure(EntityTypeBuilder<Position> entity)
    {
        entity.HasKey(p => p.PositionCode);

        entity.Property(p => p.Name).HasMaxLength(100);

        entity.HasIndex(p => p.Name).IsUnique();

        entity.ToTable(t =>
        {
            t.HasCheckConstraint("ck_position_code", "position_code > 0");
        });
    }
}
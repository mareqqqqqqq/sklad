using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class ZoneConfiguration : IEntityTypeConfiguration<Zone>
{
    public void Configure(EntityTypeBuilder<Zone> entity)
    {
        entity.HasKey(z => z.ZoneNumber);

        entity.Property(z => z.ZoneNumber).HasMaxLength(5);
        entity.Property(z => z.Name).HasMaxLength(50);

        entity.HasOne(z => z.StorageMode)
            .WithMany()
            .HasForeignKey(z => z.StorageModeCode)
            .OnDelete(DeleteBehavior.Restrict);
    }
}

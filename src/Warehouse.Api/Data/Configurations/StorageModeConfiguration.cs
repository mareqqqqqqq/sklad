using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class StorageModeConfiguration : IEntityTypeConfiguration<StorageMode>
{
    public void Configure(EntityTypeBuilder<StorageMode> entity)
    {
        entity.HasKey(m => m.StorageModeCode);

        entity.Property(m => m.Name).HasMaxLength(50);
            
        entity.HasIndex(m => m.Name).IsUnique();
            
        entity.Property(m => m.MinTemperature).HasPrecision(4, 1);
        entity.Property(m => m.MaxTemperature).HasPrecision(4, 1);

        entity.ToTable(t =>
        {
            t.HasCheckConstraint("ck_storage_mode_code", "storage_mode_code > 0");
            t.HasCheckConstraint("ck_min_tmp_max_tmp", "min_temperature < max_temperature ");
            t.HasCheckConstraint("ck_min_humidity", "min_humidity >= 0 AND min_humidity <= 100");
            t.HasCheckConstraint("ck_max_humidity", "max_humidity >= 0 AND max_humidity <= 100");
            t.HasCheckConstraint("ck_min_max_humidity", "min_humidity < max_humidity");
        });
    }
}
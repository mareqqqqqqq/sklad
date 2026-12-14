using Microsoft.EntityFrameworkCore; 
using Microsoft.EntityFrameworkCore.Metadata.Builders; 
using Warehouse.Api.Models; 

namespace Warehouse.Api.Data;

public class BaseRateConfiguration : IEntityTypeConfiguration<BaseRate>
{
    public void Configure(EntityTypeBuilder<BaseRate> entity)
    {
        entity.HasKey(r => r.BaseRateCode);

        entity.HasIndex(r => new { r.CellTypeCode, r.StorageModeCode, r.StartDate }).IsUnique();

        entity.Property(r => r.PricePerDay).HasPrecision(10, 2);
        
        entity.HasOne(baseRate => baseRate.CellType)
            .WithMany()
            .HasForeignKey(baseRate => baseRate.CellTypeCode)
            .OnDelete(DeleteBehavior.Restrict);

        entity.HasOne(storageMode => storageMode.StorageMode)
            .WithMany()
            .HasForeignKey(storageMode => storageMode.StorageModeCode)
            .OnDelete(DeleteBehavior.Restrict);
        
        entity.ToTable(baseRate =>
        {
            baseRate.HasCheckConstraint("ck_base_rate_base_rate_code", "base_rate_code > 0");
            baseRate.HasCheckConstraint("ck_base_rate_base_rate_dates", "end_date >= start_date");
            baseRate.HasCheckConstraint("ck_base_rate_price_per_day", "price_per_day > 0");
        });
    }
}
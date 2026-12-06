using Microsoft.EntityFrameworkCore; 
using Microsoft.EntityFrameworkCore.Metadata.Builders; 
using Warehouse.Api.Models; 
namespace Warehouse.Api.Data;

public class DepositorConfiguration : IEntityTypeConfiguration<Depositor>
{
    public void Configure(EntityTypeBuilder<Depositor> entity)
    {
        entity.HasKey(d => d.Inn);

        entity.Property(d => d.Inn).HasMaxLength(12);
        entity.Property(d => d.Name).HasMaxLength(200);
        entity.Property(d => d.Address).HasMaxLength(300);
        entity.Property(d => d.Phone).HasMaxLength(20);

        entity.ToTable(t => t.HasCheckConstraint(
            "ck_depositors_inn",
            "inn ~ '^([0-9]{10}|[0-9]{12})$'"));
    }
}
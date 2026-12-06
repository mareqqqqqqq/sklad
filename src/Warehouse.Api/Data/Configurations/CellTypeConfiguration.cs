using Microsoft.EntityFrameworkCore; 
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;
namespace Warehouse.Api.Data;

public class CellTypeConfiguration : IEntityTypeConfiguration<CellType>
{
    public void Configure(EntityTypeBuilder<CellType> entity)
    {
        entity.HasKey(t => t.CellTypeCode);

        entity.Property(t => t.Name).HasMaxLength(50);
        entity.HasIndex(t => t.Name).IsUnique(); 
            
        entity.Property(c => c.Kind)
            .HasConversion<string>()
            .HasMaxLength(10);

        entity.ToTable(t =>
        {
            t.HasCheckConstraint("ck_cell_type_code", "cell_type_code > 0");
            t.HasCheckConstraint("ck_cell_types_kind", "kind IN ('Rack', 'Floor')");
            t.HasCheckConstraint("ck_cell_max_length", "max_length > 0 AND max_width > 0 AND max_height > 0");
            t.HasCheckConstraint("ck_cell_load_capacity", "load_capacity > 0");
        });
    }
}
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class RowConfiguration : IEntityTypeConfiguration<Row>
{
    public void Configure(EntityTypeBuilder<Row> entity)
    {
        entity.HasKey(r => new { r.ZoneNumber, r.RowNumber });

        entity.Property(r => r.ZoneNumber).HasMaxLength(5);

        entity.HasOne(r => r.Zone)
            .WithMany(z => z.Rows)
            .HasForeignKey(r => r.ZoneNumber)
            .OnDelete(DeleteBehavior.Restrict);

        entity.ToTable(table =>
        {
            table.HasCheckConstraint("ck_row_number", "row_number > 0");
        });
    }
}

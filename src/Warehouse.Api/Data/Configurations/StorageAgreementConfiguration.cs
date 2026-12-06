using Microsoft.EntityFrameworkCore; 
using Microsoft.EntityFrameworkCore.Metadata.Builders; 
using Warehouse.Api.Data;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class StorageAgreementConfiguration : IEntityTypeConfiguration<StorageAgreement>
{
    public void Configure(EntityTypeBuilder<StorageAgreement> entity)
    {
        entity.HasKey(a => a.AgreementNumber);

        entity.Property(a => a.AgreementNumber).HasMaxLength(20);
        entity.Property(a => a.DepositorInn).HasMaxLength(12);

        entity.HasOne(d => d.Depositor)
            .WithMany(d => d.StorageAgreements)
            .HasForeignKey(d => d.DepositorInn)
            .OnDelete(DeleteBehavior.Restrict);
            
        entity.ToTable(a => a.HasCheckConstraint(
            "ck_storage_agreement_dates",
            "end_date >= start_date"));
    }
}
using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Models; 

namespace Warehouse.Api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
        
    }

    public DbSet<Depositor> Depositors => Set<Depositor>();
    public DbSet<StorageAgreement> StorageAgreements => Set<StorageAgreement>();
    public DbSet<CellType> CellTypes => Set<CellType>(); 
    
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Depositor>(entity =>
        {
            entity.HasKey(d => d.Inn);

            entity.Property(d => d.Inn).HasMaxLength(12);
            entity.Property(d => d.Name).HasMaxLength(200);
            entity.Property(d => d.Address).HasMaxLength(300);
            entity.Property(d => d.Phone).HasMaxLength(20);

            entity.ToTable(t => t.HasCheckConstraint(
                "ck_depositors_inn",
                "inn ~ '^([0-9]{10}|[0-9]{12})$'"));
        });

        modelBuilder.Entity<StorageAgreement>(entity =>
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
        });

        modelBuilder.Entity<CellType>(entity =>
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
        });
    }
}
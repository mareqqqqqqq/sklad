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
    public DbSet<StorageMode> StorageModes => Set<StorageMode>();
    public DbSet<Position> Positions => Set<Position>(); 
    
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

        modelBuilder.Entity<StorageMode>(entity =>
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
        });

        modelBuilder.Entity<Position>(entity =>
        {
            entity.HasKey(p => p.PositionCode);

            entity.Property(p => p.Name).HasMaxLength(100);

            entity.HasIndex(p => p.Name).IsUnique();

            entity.ToTable(t =>
            {
                t.HasCheckConstraint("ck_position_code", "position_code > 0");
            });
        });
    }
}
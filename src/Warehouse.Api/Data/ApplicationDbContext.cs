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
    public DbSet<BaseRate> BaseRates => Set<BaseRate>();
    public DbSet<Employee> Employees => Set<Employee>();
    public DbSet<EmployeePosition> EmployeePositions => Set<EmployeePosition>();
    public DbSet<Zone> Zones => Set<Zone>();
    public DbSet<Row> Rows => Set<Row>();
    public DbSet<Rack> Racks => Set<Rack>();
    public DbSet<Tier> Tiers => Set<Tier>();
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
    }
}
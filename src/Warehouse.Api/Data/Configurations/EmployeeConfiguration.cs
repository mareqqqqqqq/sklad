using Microsoft.EntityFrameworkCore; 
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class EmployeeConfiguration : IEntityTypeConfiguration<Employee>
{
    public void Configure(EntityTypeBuilder<Employee> entity)
    {
        entity.HasKey(e => e.PersonnelNumber);

        entity.Property(e => e.PersonnelNumber).HasMaxLength(10);
        entity.Property(e => e.FullName).HasMaxLength(150); 
        entity.Property(ep => ep.HireDate).HasDefaultValueSql("CURRENT_DATE");
        
        entity.ToTable(table =>
        {
            table.HasCheckConstraint("ck_employee_dates", "dismissal_date >= hire_date");
        });
    }
}
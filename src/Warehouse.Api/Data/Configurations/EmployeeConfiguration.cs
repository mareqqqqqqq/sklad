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
        entity.Property(e => e.PasswordHash).HasMaxLength(200);
        
        entity.ToTable(table =>
        {
            table.HasCheckConstraint("ck_employee_dates", "dismissal_date >= hire_date");
        });
    }
}
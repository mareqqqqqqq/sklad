using Microsoft.EntityFrameworkCore; 
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Warehouse.Api.Models;

namespace Warehouse.Api.Data;

public class EmployeePositionConfiguration : IEntityTypeConfiguration<EmployeePosition>
{
    public void Configure(EntityTypeBuilder<EmployeePosition> entity)
    {
        entity.HasKey(ep => new { ep.PersonnelNumber, ep.PositionCode, ep.AssignedDate });

        entity.Property(ep => ep.PersonnelNumber).HasMaxLength(10);
        entity.Property(ep => ep.Salary).HasPrecision(10, 2);
        
        
        entity.HasOne(ep => ep.Employee)
            .WithMany()
            .HasForeignKey(ep => ep.PersonnelNumber)
            .OnDelete(DeleteBehavior.Restrict);

        entity.HasOne(ep => ep.Position)
            .WithMany()
            .HasForeignKey(ep => ep.PositionCode)
            .OnDelete(DeleteBehavior.Restrict);
        
        

        entity.ToTable(entity =>
        {
            entity.HasCheckConstraint("ck_employee_position_dates", "removed_date >= assigned_date");
            entity.HasCheckConstraint("ck_employee_position_salary", "salary > 0");
        });
    }
}
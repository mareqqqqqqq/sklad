using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Warehouse.Api.Migrations
{
    /// <inheritdoc />
    public partial class addEmployees : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "employees",
                columns: table => new
                {
                    personnel_number = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    full_name = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false),
                    hire_date = table.Column<DateOnly>(type: "date", nullable: false),
                    dismissal_date = table.Column<DateOnly>(type: "date", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_employees", x => x.personnel_number);
                    table.CheckConstraint("ck_employee_dates", "dismissal_date >= hire_date");
                });

            migrationBuilder.CreateTable(
                name: "employee_positions",
                columns: table => new
                {
                    personnel_number = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    position_code = table.Column<int>(type: "integer", nullable: false),
                    assigned_date = table.Column<DateOnly>(type: "date", nullable: false),
                    removed_date = table.Column<DateOnly>(type: "date", nullable: true),
                    salary = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_employee_positions", x => new { x.personnel_number, x.position_code, x.assigned_date });
                    table.CheckConstraint("ck_employee_position_dates", "removed_date >= assigned_date");
                    table.CheckConstraint("ck_employee_position_salary", "salary > 0");
                    table.ForeignKey(
                        name: "fk_employee_positions_employees_personnel_number",
                        column: x => x.personnel_number,
                        principalTable: "employees",
                        principalColumn: "personnel_number",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_employee_positions_positions_position_code",
                        column: x => x.position_code,
                        principalTable: "positions",
                        principalColumn: "position_code",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "ix_employee_positions_position_code",
                table: "employee_positions",
                column: "position_code");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "employee_positions");

            migrationBuilder.DropTable(
                name: "employees");
        }
    }
}

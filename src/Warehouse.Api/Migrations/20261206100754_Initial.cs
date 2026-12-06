using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Warehouse.Api.Migrations
{
    /// <inheritdoc />
    public partial class Initial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "cell_types",
                columns: table => new
                {
                    cell_type_code = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    name = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    max_length = table.Column<int>(type: "integer", nullable: false),
                    max_width = table.Column<int>(type: "integer", nullable: false),
                    max_height = table.Column<int>(type: "integer", nullable: false),
                    load_capacity = table.Column<int>(type: "integer", nullable: false),
                    kind = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_cell_types", x => x.cell_type_code);
                    table.CheckConstraint("ck_cell_load_capacity", "load_capacity > 0");
                    table.CheckConstraint("ck_cell_max_length", "max_length > 0 AND max_width > 0 AND max_height > 0");
                    table.CheckConstraint("ck_cell_type_code", "cell_type_code > 0");
                    table.CheckConstraint("ck_cell_types_kind", "kind IN ('Rack', 'Floor')");
                });

            migrationBuilder.CreateTable(
                name: "depositors",
                columns: table => new
                {
                    inn = table.Column<string>(type: "character varying(12)", maxLength: 12, nullable: false),
                    name = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    address = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: false),
                    phone = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_depositors", x => x.inn);
                    table.CheckConstraint("ck_depositors_inn", "inn ~ '^([0-9]{10}|[0-9]{12})$'");
                });

            migrationBuilder.CreateTable(
                name: "storage_agreements",
                columns: table => new
                {
                    agreement_number = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    depositor_inn = table.Column<string>(type: "character varying(12)", maxLength: 12, nullable: false),
                    start_date = table.Column<DateOnly>(type: "date", nullable: false),
                    end_date = table.Column<DateOnly>(type: "date", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_storage_agreements", x => x.agreement_number);
                    table.CheckConstraint("ck_storage_agreement_dates", "end_date >= start_date");
                    table.ForeignKey(
                        name: "fk_storage_agreements_depositors_depositor_inn",
                        column: x => x.depositor_inn,
                        principalTable: "depositors",
                        principalColumn: "inn",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "ix_cell_types_name",
                table: "cell_types",
                column: "name",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_storage_agreements_depositor_inn",
                table: "storage_agreements",
                column: "depositor_inn");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "cell_types");

            migrationBuilder.DropTable(
                name: "storage_agreements");

            migrationBuilder.DropTable(
                name: "depositors");
        }
    }
}

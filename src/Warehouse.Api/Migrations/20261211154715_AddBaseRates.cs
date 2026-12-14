using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Warehouse.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddBaseRates : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "base_rates",
                columns: table => new
                {
                    base_rate_code = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    cell_type_code = table.Column<int>(type: "integer", nullable: false),
                    storage_mode_code = table.Column<int>(type: "integer", nullable: false),
                    start_date = table.Column<DateOnly>(type: "date", nullable: false),
                    end_date = table.Column<DateOnly>(type: "date", nullable: true),
                    price_per_day = table.Column<decimal>(type: "numeric(10,2)", precision: 10, scale: 2, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_base_rates", x => x.base_rate_code);
                    table.CheckConstraint("ck_base_rate_base_rate_code", "base_rate_code > 0");
                    table.CheckConstraint("ck_base_rate_base_rate_dates", "end_date >= start_date");
                    table.CheckConstraint("ck_base_rate_price_per_day", "price_per_day > 0");
                    table.ForeignKey(
                        name: "fk_base_rates_cell_types_cell_type_code",
                        column: x => x.cell_type_code,
                        principalTable: "cell_types",
                        principalColumn: "cell_type_code",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_base_rates_storage_modes_storage_mode_code",
                        column: x => x.storage_mode_code,
                        principalTable: "storage_modes",
                        principalColumn: "storage_mode_code",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "ix_base_rates_cell_type_code_storage_mode_code_start_date",
                table: "base_rates",
                columns: new[] { "cell_type_code", "storage_mode_code", "start_date" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_base_rates_storage_mode_code",
                table: "base_rates",
                column: "storage_mode_code");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "base_rates");
        }
    }
}

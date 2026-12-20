using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Warehouse.Api.Migrations
{
    /// <inheritdoc />
    public partial class addWarehouseStructure : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "zones",
                columns: table => new
                {
                    zone_number = table.Column<string>(type: "character varying(5)", maxLength: 5, nullable: false),
                    storage_mode_code = table.Column<int>(type: "integer", nullable: false),
                    name = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_zones", x => x.zone_number);
                    table.ForeignKey(
                        name: "fk_zones_storage_modes_storage_mode_code",
                        column: x => x.storage_mode_code,
                        principalTable: "storage_modes",
                        principalColumn: "storage_mode_code",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "rows",
                columns: table => new
                {
                    zone_number = table.Column<string>(type: "character varying(5)", maxLength: 5, nullable: false),
                    row_number = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_rows", x => new { x.zone_number, x.row_number });
                    table.CheckConstraint("ck_row_number", "row_number > 0");
                    table.ForeignKey(
                        name: "fk_rows_zones_zone_number",
                        column: x => x.zone_number,
                        principalTable: "zones",
                        principalColumn: "zone_number",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "racks",
                columns: table => new
                {
                    zone_number = table.Column<string>(type: "character varying(5)", maxLength: 5, nullable: false),
                    row_number = table.Column<int>(type: "integer", nullable: false),
                    rack_number = table.Column<int>(type: "integer", nullable: false),
                    last_inspection_date = table.Column<DateOnly>(type: "date", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_racks", x => new { x.zone_number, x.row_number, x.rack_number });
                    table.CheckConstraint("ck_rack_number", "rack_number > 0");
                    table.ForeignKey(
                        name: "fk_racks_rows_zone_number_row_number",
                        columns: x => new { x.zone_number, x.row_number },
                        principalTable: "rows",
                        principalColumns: new[] { "zone_number", "row_number" },
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "tiers",
                columns: table => new
                {
                    zone_number = table.Column<string>(type: "character varying(5)", maxLength: 5, nullable: false),
                    row_number = table.Column<int>(type: "integer", nullable: false),
                    rack_number = table.Column<int>(type: "integer", nullable: false),
                    tier_number = table.Column<int>(type: "integer", nullable: false),
                    cell_length = table.Column<int>(type: "integer", nullable: false),
                    cell_depth = table.Column<int>(type: "integer", nullable: false),
                    cell_height = table.Column<int>(type: "integer", nullable: false),
                    cell_load_capacity = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_tiers", x => new { x.zone_number, x.row_number, x.rack_number, x.tier_number });
                    table.CheckConstraint("ck_tier_cell_load_capacity", "cell_load_capacity > 0");
                    table.CheckConstraint("ck_tier_cell_size", "cell_length > 0 AND cell_depth > 0 AND cell_height > 0");
                    table.CheckConstraint("ck_tier_number", "tier_number > 0");
                    table.ForeignKey(
                        name: "fk_tiers_racks_zone_number_row_number_rack_number",
                        columns: x => new { x.zone_number, x.row_number, x.rack_number },
                        principalTable: "racks",
                        principalColumns: new[] { "zone_number", "row_number", "rack_number" },
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "ix_zones_storage_mode_code",
                table: "zones",
                column: "storage_mode_code");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "tiers");

            migrationBuilder.DropTable(
                name: "racks");

            migrationBuilder.DropTable(
                name: "rows");

            migrationBuilder.DropTable(
                name: "zones");
        }
    }
}

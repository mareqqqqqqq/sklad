using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Warehouse.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddStorageModelsAndPositions : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "positions",
                columns: table => new
                {
                    position_code = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_positions", x => x.position_code);
                    table.CheckConstraint("ck_position_code", "position_code > 0");
                });

            migrationBuilder.CreateTable(
                name: "storage_modes",
                columns: table => new
                {
                    storage_mode_code = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    name = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    min_temperature = table.Column<decimal>(type: "numeric(4,1)", precision: 4, scale: 1, nullable: false),
                    max_temperature = table.Column<decimal>(type: "numeric(4,1)", precision: 4, scale: 1, nullable: false),
                    min_humidity = table.Column<int>(type: "integer", nullable: false),
                    max_humidity = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_storage_modes", x => x.storage_mode_code);
                    table.CheckConstraint("ck_max_humidity", "max_humidity >= 0 AND max_humidity <= 100");
                    table.CheckConstraint("ck_min_humidity", "min_humidity >= 0 AND min_humidity <= 100");
                    table.CheckConstraint("ck_min_max_humidity", "min_humidity < max_humidity");
                    table.CheckConstraint("ck_min_tmp_max_tmp", "min_temperature < max_temperature ");
                    table.CheckConstraint("ck_storage_mode_code", "storage_mode_code > 0");
                });

            migrationBuilder.CreateIndex(
                name: "ix_positions_name",
                table: "positions",
                column: "name",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_storage_modes_name",
                table: "storage_modes",
                column: "name",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "positions");

            migrationBuilder.DropTable(
                name: "storage_modes");
        }
    }
}

using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Data;
using Warehouse.Api.Services; 

var builder = WebApplication.CreateBuilder(args); 

builder.Services.AddDbContext<ApplicationDbContext>(options => 
    options
        .UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"))
        .UseSnakeCaseNamingConvention());

builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddScoped<IDepositorService, DepositorService>(); 

var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); 
}

app.UseHttpsRedirection();
app.MapControllers();


app.Run(); 
        
        
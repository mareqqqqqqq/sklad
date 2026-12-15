using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Data;
using Warehouse.Api.Services; 
using Warehouse.Api.Exceptions;

var builder = WebApplication.CreateBuilder(args); 

builder.Services.AddDbContext<ApplicationDbContext>(options => 
    options
        .UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"))
        .UseSnakeCaseNamingConvention());

builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddScoped<IDepositorService, DepositorService>();
builder.Services.AddScoped<IEmployeeService, EmployeeService>();

builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

var app = builder.Build();

app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); 
}

app.UseHttpsRedirection();
app.MapControllers();


app.Run(); 
        
        
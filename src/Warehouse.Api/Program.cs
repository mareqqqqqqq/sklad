using Microsoft.EntityFrameworkCore; 
using Warehouse.Api.Data;
using Warehouse.Api.Features.Agreements;
using Warehouse.Api.Features.Auth;
using Warehouse.Api.Features.BaseRates;
using Warehouse.Api.Features.CellTypes;
using Warehouse.Api.Features.Depositors;
using Warehouse.Api.Features.Employees;
using Warehouse.Api.Features.Positions;
using Warehouse.Api.Features.StorageModes;
using Warehouse.Api.Features.WarehouseLayout; 
using Warehouse.Api.Common.Exceptions;
using System.Text; 
using Microsoft.AspNetCore.Authentication.JwtBearer; 
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args); 

builder.Services.AddDbContext<ApplicationDbContext>(options => 
    options
        .UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"))
        .UseSnakeCaseNamingConvention());

builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddScoped<IDepositorService, DepositorService>();
builder.Services.AddScoped<IAgreementService, AgreementService>();
builder.Services.AddScoped<IStorageModeService, StorageModeService>();
builder.Services.AddScoped<ICellTypeService, CellTypeService>();
builder.Services.AddScoped<IPositionService, PositionService>();
builder.Services.AddScoped<IBaseRateService, BaseRateService>();
builder.Services.AddScoped<IEmployeeService, EmployeeService>();
builder.Services.AddScoped<IWarehouseLayoutService, WarehouseLayoutService>();
builder.Services.AddScoped<ITokenService, TokenService>();

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        var jwt = builder.Configuration.GetSection("Jwt");

        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwt["Issuer"],
            ValidateAudience = true,
            ValidAudience = jwt["Audience"],
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt["Key"]!))
        };
    });

builder.Services.AddAuthorization();

    

builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();










var app = builder.Build();

app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); 
}

app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();


app.Run(); 
        
        
using System.ComponentModel.DataAnnotations;

namespace Warehouse.Api.Features.Auth;

public class LoginDto
{
    [MaxLength(10)]
    public string PersonnelNumber { get; set; } = string.Empty;

    [MaxLength(100)] public string Password { get; set; } = string.Empty;
}

public class LoginResponseDto
{
    public string Token { get; set; } = string.Empty;
    public string PersonnelNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
}
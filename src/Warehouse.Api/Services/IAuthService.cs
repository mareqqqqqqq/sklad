using Warehouse.Api.Dtos;

namespace Warehouse.Api.Services;

public interface IAuthService
{
    Task<LoginResponseDto> LoginAsync(LoginDto dto);
}
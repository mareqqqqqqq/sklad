namespace Warehouse.Api.Features.Auth;

public interface ITokenService
{
    string CreateToken(string personnelNumber, string fullName, string role);
}
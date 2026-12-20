namespace Warehouse.Api.Services;

public interface ITokenService
{
    string CreateToken(string personnelNumber, string fullName, string role);
}
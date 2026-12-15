using Shopee.Data.Entities;

namespace Shopee.Services.Contracts
{
    public interface ITokenService
    {
        string CreateToken(Profile profile);
    }
}

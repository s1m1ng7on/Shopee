using Shopee.Services.Models.Auth;

namespace Shopee.Services.Contracts
{
    public interface IAuthService
    {
        Task<AuthResult<AuthResponseDto>> LoginAsync(LoginDto loginDto);
        Task<AuthResult<AuthResponseDto>> SignupAsync(SignupDto signupDto);
    }
}

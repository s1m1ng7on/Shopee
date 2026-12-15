using Shopee.Services.Contracts;
using Shopee.Services.Models.Auth;
using Microsoft.AspNetCore.Identity;
using Shopee.Data.Entities;

namespace Shopee.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<Profile> _userManager;
        private readonly SignInManager<Profile> _signInManager;
        private readonly ITokenService _tokenService;

        public AuthService(UserManager<Profile> userManager, SignInManager<Profile> signInManager, ITokenService tokenService)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _tokenService = tokenService;
        }

        public async Task<AuthResult<AuthResponseDto>> LoginAsync(LoginDto loginDto)
        {
            var profile = await _userManager.FindByEmailAsync(loginDto.Email);

            if (profile == null)
            {
                return new AuthResult<AuthResponseDto>
                {
                    Succeeded = false,
                    Errors = ["Invalid email or password."]
                };
            }

            var isPasswordValid = await _userManager.CheckPasswordAsync(profile, loginDto.Password);

            if (!isPasswordValid)
            {
                return new AuthResult<AuthResponseDto>
                {
                    Succeeded = false,
                    Errors = ["Invalid email or password."]
                };
            }

            var token = _tokenService.CreateToken(profile);

            return new AuthResult<AuthResponseDto>
            {
                Succeeded = true,
                ResultData = new AuthResponseDto
                {
                    Token = token,
                    AccountId = profile.Id,
                    FirstName = profile.FirstName,
                    LastName = profile.LastName,
                    Email = profile.Email
                }
            };
        }

        public async Task<AuthResult<AuthResponseDto>> SignupAsync(SignupDto signupDto)
        {
            var existingProfile = await _userManager.FindByEmailAsync(signupDto.Email);

            if (existingProfile != null)
                return new AuthResult<AuthResponseDto>
                {
                    Succeeded = false,
                    Errors = ["An account with this email already exists."]
                };

            var profile = new Profile
            {
                FirstName = signupDto.FirstName,
                LastName = signupDto.LastName,
                Email = signupDto.Email,
                UserName = signupDto.Email,
                CreatedOn = DateTime.UtcNow
            };

            var result = await _userManager.CreateAsync(profile, signupDto.Password);

            if (!result.Succeeded)
                return new AuthResult<AuthResponseDto>
                {
                    Succeeded = false,
                    Errors = result.Errors.Select(error => error.Description)
                };

            var token = _tokenService.CreateToken(profile);

            return new AuthResult<AuthResponseDto>
            {
                Succeeded = true,
                ResultData = new AuthResponseDto
                {
                    Token = token,
                    AccountId = profile.Id,
                    FirstName = profile.FirstName,
                    LastName = profile.LastName,
                    Email = profile.Email
                }
            };
        }
    }
}

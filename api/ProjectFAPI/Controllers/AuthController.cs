using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Shopee.Services.Models.Auth;
using Shopee.Services.Contracts;

namespace ProjectFAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IConfiguration _configuration;

        public AuthController(IAuthService authService, IConfiguration configuration)
        {
            _authService = authService;
            _configuration = configuration;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto loginDto)
        {
            var result = await _authService.LoginAsync(loginDto);

            if (!result.Succeeded)
                return BadRequest(result.Errors);

            return Ok(result.ResultData);
        }

        [HttpPost("signup")]
        public async Task<IActionResult> Signup(SignupDto signupDto)
        {
            var result = await _authService.SignupAsync(signupDto);

            if (!result.Succeeded)
                return BadRequest(result.Errors);

            return Ok(result.ResultData);
        }
    }
}

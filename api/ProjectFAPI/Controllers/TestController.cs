using Microsoft.AspNetCore.Mvc;

namespace ProjectFAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(new
            {
                message = "Hello from ASP.NET Core Web API",
                success = true
            });
        }

        [HttpPost]
        public IActionResult Post([FromBody] UserDto user)
        {
            return Ok(new
            {
                message = $"Hello, {user.Name}",
                age = user.Age
            });
        }

        public class UserDto
        {
            public string Name { get; set; } = "";
            public int Age { get; set; }
        }
    }
}

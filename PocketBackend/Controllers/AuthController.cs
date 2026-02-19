using Microsoft.AspNetCore.Mvc;
using PocketBackend.Data;
using PocketBackend.Services;
using PocketBackend.Models;
using System.Linq;

namespace PocketBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            Console.WriteLine("Login API Hit");
            Console.WriteLine($"Email: {request.Email}");
            Console.WriteLine($"Password: {request.LoginPassword}");

        var user = _authService.Login(request.Email, request.LoginPassword);

        if (user == null)
            return Unauthorized("Invalid credentials");

        return Ok(new
        {
            userId = user.Id,
            fullName = user.FullName,
            roleId = user.RoleId
        });

        }

    }
}

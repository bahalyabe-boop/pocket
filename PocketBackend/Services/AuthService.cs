using PocketBackend.Repositories;
using PocketBackend.Models;
using Microsoft.Extensions.Logging;

namespace PocketBackend.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;
        private readonly ILogger<AuthService> _logger;

        public AuthService(IUserRepository userRepository, ILogger<AuthService> logger)
        {
            _userRepository = userRepository;
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        }

        public Users? Login(string email, string LoginPassword)
        {
            var user = _userRepository.GetUser(email, LoginPassword);
            if (user == null)
            {
                _logger.LogWarning("Login failed for {Email}", email);
                return null;
            }
            return user;
        }
    }
}
using PocketBackend.Models;

namespace PocketBackend.Services
{
    public interface IAuthService
    {
        Users? Login(string email, string LoginPassword);

    }
}

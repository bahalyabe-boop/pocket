using PocketBackend.Models;

namespace PocketBackend.Repositories
{
    public interface IUserRepository
    {
        Users? GetUser(string email, string LoginPassword);
    }
}

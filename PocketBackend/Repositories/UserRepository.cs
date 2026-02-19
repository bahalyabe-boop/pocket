using PocketBackend.Data;
using PocketBackend.Models;
using System.Linq;

namespace PocketBackend.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly ApplicationDbContext _context;

        public UserRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Users? GetUser(string email, string LoginPassword)
        {
            // Log incoming request values
            Console.WriteLine($"[DEBUG] Incoming Email: {email}, Incoming Password: {LoginPassword}");

            var user = _context.Users.FirstOrDefault(u =>
                u.Email != null &&
                u.LoginPassword != null &&
                u.Email.ToLower().Trim() == email.ToLower().Trim() &&
                u.LoginPassword.Trim() == LoginPassword.Trim() &&
                !u.IsDeleted
                
            );          

            if (user != null)
            {
                Console.WriteLine($"[DEBUG] Matched User -> DB Email: {user.Email}, DB Password: {user.LoginPassword}, IsDeleted: {user.IsDeleted}");
            }
            else
            {
                Console.WriteLine("[DEBUG] No matching user found in DB.");
                // Optional: log all users for inspection
                foreach (var u in _context.Users)
                {
                    Console.WriteLine($"[DEBUG] DB User -> Email: {u.Email}, Password: {u.LoginPassword}, IsDeleted: {u.IsDeleted}");
                }
            }

            return user;
        }
    }
}
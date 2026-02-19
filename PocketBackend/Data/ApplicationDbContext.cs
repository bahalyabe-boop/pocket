using Microsoft.EntityFrameworkCore;
using PocketBackend.Models;

namespace PocketBackend.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options) { }

        public DbSet<Users> Users { get; set; }
        public DbSet<Role> Role { get; set; }
    }
}

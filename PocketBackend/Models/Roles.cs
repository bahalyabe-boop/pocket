using System.ComponentModel.DataAnnotations.Schema;

namespace PocketBackend.Models
{
    [Table("app_role")]   // 🔥 ADD THIS
    public class Role
    {
        public int Id { get; set; }

        [Column("role_code")]
        public string? RoleCode { get; set; }

        [Column("name")]
        public string? Name { get; set; }

        public ICollection<Users> Users { get; set; }
    }
}

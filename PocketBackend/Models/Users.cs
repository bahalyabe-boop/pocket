using System.ComponentModel.DataAnnotations.Schema;

namespace PocketBackend.Models
{
    [Table("users")]   // 🔥 ADD THIS
    public class Users
    {
        public int Id { get; set; }

        [Column("full_name")]
        public string? FullName { get; set; }

        [Column("email")]
        public string? Email { get; set; }

        [Column("LoginPassword")]
        public string? LoginPassword { get; set; }

        [Column("role_id")]
        public int RoleId { get; set; }

        [Column("status_code")]
        public string? StatusCode { get; set; }

        [Column("is_deleted")]
        public bool IsDeleted { get; set; }

        public Role? Role { get; set; }
    }
}

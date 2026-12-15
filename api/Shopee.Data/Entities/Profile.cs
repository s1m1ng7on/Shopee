using Microsoft.AspNetCore.Identity;

namespace Shopee.Data.Entities
{
    public class Profile : IdentityUser
    {
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required DateTime CreatedOn { get; set; }
    }
}

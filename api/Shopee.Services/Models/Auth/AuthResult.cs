namespace Shopee.Services.Models.Auth
{
    public class AuthResult<T>
    {
        public bool Succeeded { get; set; }
        public T? ResultData { get; set; }
        public IEnumerable<string> Errors { get; set; } = [];
    }
}

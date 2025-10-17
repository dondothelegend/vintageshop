using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Application/DTOs/Auth/LoginRequest.cs
namespace VintageStore.Application.DTOs.Auth;

public class LoginRequest
{
    public string Email { get; set; } = default!;
    public string Password { get; set; } = default!;
}
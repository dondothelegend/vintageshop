using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Application/Interfaces/IUserRepository.cs
using VintageStore.Domain.Entities;

namespace VintageStore.Application.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByIdAsync(int id); 
    Task<User?> GetByEmailAsync(string email);
    Task<User> AddAsync(User user);
    Task<bool> EmailExistsAsync(string email);
}
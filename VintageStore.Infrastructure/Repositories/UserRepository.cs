using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Infrastructure/Repositories/UserRepository.cs
using Microsoft.EntityFrameworkCore;
using VintageStore.Application.Interfaces;
using VintageStore.Domain.Entities;
using VintageStore.Infrastructure.Data;

namespace VintageStore.Infrastructure.Repositories;

public class UserRepository : IUserRepository
{
    private readonly VintageStoreDbContext _context;

    public UserRepository(VintageStoreDbContext context)
    {
        _context = context;
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        return await _context.Users
            .FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task<User> AddAsync(User user)
    {
        _context.Users.Add(user);
        await _context.SaveChangesAsync();
        return user;
    }

    public async Task<bool> EmailExistsAsync(string email)
    {
        return await _context.Users
            .AnyAsync(u => u.Email == email);
    }

    public async Task<User?> GetByIdAsync(int id)
    {
        return await _context.Users
            .FirstOrDefaultAsync(u => u.Id == id);
    }
}
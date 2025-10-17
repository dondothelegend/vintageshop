using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Infrastructure/Repositories/ProductRepository.cs
using Microsoft.EntityFrameworkCore;
using VintageStore.Application.Interfaces;
using VintageStore.Domain.Entities;
using VintageStore.Infrastructure.Data;

namespace VintageStore.Infrastructure.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly VintageStoreDbContext _context;

    public ProductRepository(VintageStoreDbContext context)
    {
        _context = context;
    }

    public async Task<Product?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Products
            .Include(p => p.User) // Добавляем загрузку пользователя
            .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);
    }

    public async Task<List<Product>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Products
            .Include(p => p.User) // Добавляем загрузку пользователя
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task<Product> AddAsync(Product product, CancellationToken cancellationToken = default)
    {
        try
        {
            Console.WriteLine($"🔄 Adding product to database: {product.Name}");

            _context.Products.Add(product);
            await _context.SaveChangesAsync(cancellationToken);

            Console.WriteLine($"✅ Product saved to database: {product.Id}");

            // Загружаем связанного пользователя
            if (product.UserId.HasValue)
            {
                await _context.Entry(product)
                    .Reference(p => p.User)
                    .LoadAsync(cancellationToken);
                Console.WriteLine($"✅ User loaded for product: {product.User?.FirstName}");
            }
            else
            {
                Console.WriteLine($"⚠️ No UserId for product: {product.Id}");
            }

            return product;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"❌ Error in ProductRepository: {ex.Message}");
            Console.WriteLine($"🔍 Inner exception: {ex.InnerException?.Message}");
            throw;
        }
    }

    public async Task UpdateAsync(Product product, CancellationToken cancellationToken = default)
    {
        _context.Products.Update(product);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(Product product, CancellationToken cancellationToken = default)
    {
        _context.Products.Remove(product);
        await _context.SaveChangesAsync(cancellationToken);
    }
}
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Application/Services/ProductService.cs
// VintageStore.Application/Services/ProductService.cs
using Microsoft.EntityFrameworkCore;
using VintageStore.Application.DTOs;
using VintageStore.Application.Interfaces;
using VintageStore.Domain.Entities;
using VintageStore.Application.DTOs;
using VintageStore.Application.Interfaces;
using VintageStore.Domain.Entities;

namespace VintageStore.Application.Services;

public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;
    private readonly IUserRepository _userRepository; // Используем интерфейс вместо DbContext

    public ProductService(IProductRepository productRepository, IUserRepository userRepository)
    {
        _productRepository = productRepository;
        _userRepository = userRepository;
    }

    public async Task<ProductDto?> GetProductByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var product = await _productRepository.GetByIdAsync(id, cancellationToken);
        return product == null ? null : MapToDto(product);
    }

    public async Task<List<ProductDto>> GetAllProductsAsync(CancellationToken cancellationToken = default)
    {
        var products = await _productRepository.GetAllAsync(cancellationToken);
        return products.Select(MapToDto).ToList();
    }

    public async Task<ProductDto> CreateProductAsync(ProductDto productDto, int userId, CancellationToken cancellationToken = default)
    {
        try
        {
            var product = new Product
            {
                Name = productDto.Name?.Trim() ?? string.Empty,
                Description = productDto.Description?.Trim() ?? string.Empty,
                Price = productDto.Price,
                Category = productDto.Category?.Trim() ?? string.Empty,
                Condition = productDto.Condition?.Trim() ?? string.Empty,
                Year = productDto.Year,
                UserId = userId,
                CreatedAt = DateTime.UtcNow
            };

            // Базовая валидация
            if (string.IsNullOrWhiteSpace(product.Name))
                throw new Exception("Название товара обязательно");

            if (product.Price <= 0)
                throw new Exception("Цена должна быть больше 0");

            var createdProduct = await _productRepository.AddAsync(product, cancellationToken);
            return MapToDto(createdProduct);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"❌ Error in ProductService.CreateProductAsync: {ex.Message}");
            throw;
        }
    }

    private static ProductDto MapToDto(Product product)
    {
        return new ProductDto
        {
            Id = product.Id,
            Name = product.Name,
            Description = product.Description,
            Price = product.Price,
            Category = product.Category,
            Condition = product.Condition,
            Year = product.Year,
            CreatedAt = product.CreatedAt,
            UserId = product.UserId ?? 0,
            UserName = product.User != null ? $"{product.User.FirstName} {product.User.LastName}" : "Неизвестный продавец"
        };
    }
}
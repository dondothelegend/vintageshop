using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Application/Interfaces/IProductService.cs
// VintageStore.Application/Interfaces/IProductService.cs
using VintageStore.Application.DTOs;

namespace VintageStore.Application.Interfaces;

public interface IProductService
{
    Task<ProductDto?> GetProductByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<List<ProductDto>> GetAllProductsAsync(CancellationToken cancellationToken = default);
    Task<ProductDto> CreateProductAsync(ProductDto productDto, int userId, CancellationToken cancellationToken = default);
}
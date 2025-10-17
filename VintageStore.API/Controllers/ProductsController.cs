// VintageStore.API/Controllers/ProductsController.cs
using Microsoft.AspNetCore.Mvc;
using VintageStore.Application.DTOs;
using VintageStore.Application.Interfaces;

// VintageStore.API/Controllers/ProductsController.cs
using Microsoft.AspNetCore.Authorization;

using System.Security.Claims;


namespace VintageStore.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    // GET: api/products - публичный доступ
    [HttpGet]
    public async Task<ActionResult<List<ProductDto>>> GetProducts(CancellationToken cancellationToken = default)
    {
        var products = await _productService.GetAllProductsAsync(cancellationToken);
        return Ok(products);
    }

    // GET: api/products/5 - публичный доступ
    [HttpGet("{id}")]
    public async Task<ActionResult<ProductDto>> GetProduct(int id, CancellationToken cancellationToken = default)
    {
        var product = await _productService.GetProductByIdAsync(id, cancellationToken);

        if (product == null)
        {
            return NotFound();
        }

        return Ok(product);
    }

    // POST: api/products - только для авторизованных пользователей
    [Authorize]
    [HttpPost]
    [Authorize]
    [HttpPost]
    public async Task<ActionResult<ProductDto>> CreateProduct([FromBody] CreateProductRequest request, CancellationToken cancellationToken = default)
    {
        try
        {
            // Получаем ID текущего пользователя из токена
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out int userId))
            {
                return Unauthorized(new { message = "Неверный токен авторизации" });
            }

            Console.WriteLine($"🔄 Creating product for user {userId}: {request.Name}");

            // Создаем ProductDto из запроса
            var productDto = new ProductDto
            {
                Name = request.Name,
                Description = request.Description,
                Price = request.Price,
                Category = request.Category,
                Condition = request.Condition,
                Year = request.Year
            };

            var createdProduct = await _productService.CreateProductAsync(productDto, userId, cancellationToken);

            Console.WriteLine($"✅ Product created successfully: {createdProduct.Id}");

            return CreatedAtAction(nameof(GetProduct), new { id = createdProduct.Id }, createdProduct);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"❌ Error creating product: {ex.Message}");

            return BadRequest(new
            {
                message = "Ошибка при создании товара",
                error = ex.Message
            });
        }
    }
}
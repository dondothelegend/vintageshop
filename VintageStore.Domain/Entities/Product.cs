using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

// VintageStore.Domain/Entities/Product.cs
namespace VintageStore.Domain.Entities;

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = default!;
    public string Description { get; set; } = default!;
    public decimal Price { get; set; }
    public string Category { get; set; } = default!; // Например, "Одежда", "Мебель", "Аксессуары"
    public string Condition { get; set; } = default!; // Например, "Отличное", "Хорошее", "Носит следы времени"
    public int Year { get; set; } // Год выпуска/производства
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;



    public int? UserId { get; set; }
    public User? User { get; set; }
}
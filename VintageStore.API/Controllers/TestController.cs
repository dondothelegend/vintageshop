using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
// VintageStore.API/Controllers/TestController.cs
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VintageStore.Infrastructure.Data;

namespace VintageStore.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    private readonly VintageStoreDbContext _context;

    public TestController(VintageStoreDbContext context)
    {
        _context = context;
    }

    [HttpGet("tables")]
    public async Task<ActionResult> GetTables()
    {
        try
        {
            var productsTableExists = await _context.Products.AnyAsync();
            var usersTableExists = await _context.Users.AnyAsync();

            return Ok(new
            {
                ProductsTable = productsTableExists ? "Exists" : "Missing",
                UsersTable = usersTableExists ? "Exists" : "Missing",
                DatabasePath = "vintagestore.db" // Путь к файлу БД
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
    [HttpGet("migrations")]
    public async Task<ActionResult> GetMigrationsHistory()
    {
        try
        {
            // Проверяем, есть ли таблица миграций
            var migrationHistoryExists = await _context.Database.ExecuteSqlRawAsync(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='__EFMigrationsHistory'") != null;

            if (migrationHistoryExists)
            {
                var appliedMigrations = await _context.Database.SqlQueryRaw<string>(
                    "SELECT MigrationId FROM __EFMigrationsHistory ORDER BY MigrationId").ToListAsync();

                return Ok(new
                {
                    MigrationHistoryTable = "Exists",
                    AppliedMigrations = appliedMigrations
                });
            }
            else
            {
                return Ok(new
                {
                    MigrationHistoryTable = "Missing",
                    AppliedMigrations = new List<string>()
                });
            }
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("tables-list")]
    public async Task<ActionResult> GetAllTables()
    {
        try
        {
            // Получаем список всех таблиц в базе
            var tables = await _context.Database.SqlQueryRaw<string>(
                "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").ToListAsync();

            return Ok(new
            {
                AllTables = tables,
                TablesCount = tables.Count
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("check-tables")]
    public async Task<ActionResult> CheckTablesPhysically()
    {
        try
        {
            // Проверяем существование таблицы Products
            var productsExists = await _context.Database.ExecuteSqlRawAsync(
                "SELECT 1 FROM sqlite_master WHERE type='table' AND name='Products'") == 1;

            // Проверяем существование таблицы Users  
            var usersExists = await _context.Database.ExecuteSqlRawAsync(
                "SELECT 1 FROM sqlite_master WHERE type='table' AND name='Users'") == 1;

            // Проверяем структуру таблицы Products (если существует)
            List<string> productsColumns = new List<string>();
            if (productsExists)
            {
                productsColumns = await _context.Database.SqlQueryRaw<string>(
                    "PRAGMA table_info(Products)").Select(c => c.ToString()).ToListAsync();
            }

            // Проверяем структуру таблицы Users (если существует)
            List<string> usersColumns = new List<string>();
            if (usersExists)
            {
                usersColumns = await _context.Database.SqlQueryRaw<string>(
                    "PRAGMA table_info(Users)").Select(c => c.ToString()).ToListAsync();
            }

            return Ok(new
            {
                ProductsTableExists = productsExists,
                UsersTableExists = usersExists,
                ProductsColumns = productsColumns,
                UsersColumns = usersColumns,
                DatabaseFile = "vintagestore.db",
                DatabaseFileExists = System.IO.File.Exists("vintagestore.db")
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message, details = ex.StackTrace });
        }
    }

    [HttpPost("create-test-data")]
    public async Task<ActionResult> CreateTestData()
    {
        try
        {
            // Сначала удаляем старые тестовые данные (если есть)
            await _context.Database.ExecuteSqlRawAsync("DELETE FROM Products WHERE Name = 'Test Product'");
            await _context.Database.ExecuteSqlRawAsync("DELETE FROM Users WHERE Email = 'test@test.com'");

            // Создаем тестового пользователя с уникальным email
            var uniqueEmail = $"test{DateTime.Now.Ticks}@test.com";

            await _context.Database.ExecuteSqlRawAsync(@$"
            INSERT INTO Users (Email, PasswordHash, FirstName, LastName, CreatedAt) 
            VALUES ('{uniqueEmail}', 'hash', 'Test', 'User', datetime('now'))
        ");

            await _context.Database.ExecuteSqlRawAsync(@"
            INSERT INTO Products (Name, Description, Price, Category, Condition, Year, CreatedAt)
            VALUES ('Test Product', 'Test Description', 100.00, 'Test', 'Excellent', 2020, datetime('now'))
        ");

            return Ok(new
            {
                message = "Test data created successfully",
                testEmail = uniqueEmail
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                error = "Failed to create test data",
                details = ex.Message
            });
        }
    }

    [HttpPost("reset-database")]
    public async Task<ActionResult> ResetDatabase()
    {
        try
        {
            // Очищаем все таблицы
            await _context.Database.ExecuteSqlRawAsync("DELETE FROM Products");
            await _context.Database.ExecuteSqlRawAsync("DELETE FROM Users");
            await _context.Database.ExecuteSqlRawAsync("DELETE FROM sqlite_sequence");

            return Ok(new { message = "Database cleared successfully" });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }


    [HttpGet("current-user-id")]
    [Authorize]
    public ActionResult GetCurrentUserId()
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        var userEmail = User.FindFirst(ClaimTypes.Email)?.Value;

        return Ok(new
        {
            userId = userId,
            userEmail = userEmail,
            message = "Текущий пользователь"
        });
    }

    [HttpGet("db-structure")]
    public async Task<ActionResult> GetDbStructure()
    {
        try
        {
            var products = await _context.Products
                .Include(p => p.User)
                .Select(p => new {
                    p.Id,
                    p.Name,
                    UserId = p.UserId,
                    UserName = p.User != null ? p.User.FirstName : "null"
                })
                .ToListAsync();

            var users = await _context.Users.ToListAsync();

            return Ok(new
            {
                ProductsCount = products.Count,
                UsersCount = users.Count,
                Products = products.Take(5), // первые 5 товаров
                Users = users.Take(5) // первые 5 пользователей
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}
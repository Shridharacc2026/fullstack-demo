using Microsoft.AspNetCore.Mvc;
using ProductsApi.Models;

namespace ProductsApi.Controllers;

[ApiController]
[Route("api/[controller]")]   // → /api/products
public class ProductsController : ControllerBase
{
    // In-memory list just for learning (resets when the app restarts)
    private static readonly List<Product> _products =
    [
        new() { Id = 1, Name = "Keyboard", Price = 1500 },
        new() { Id = 2, Name = "Mouse",    Price = 700 }
    ];

    // GET /api/products
    [HttpGet]
    public ActionResult<IEnumerable<Product>> GetAll() => Ok(_products);

    // GET /api/products/1
    [HttpGet("{id:int}")]
    public ActionResult<Product> GetById(int id)
    {
        var product = _products.FirstOrDefault(p => p.Id == id);
        return product is null ? NotFound() : Ok(product);
    }

    // POST /api/products
    [HttpPost]
    public ActionResult<Product> Create(Product product)
    {
        product.Id = _products.Count == 0 ? 1 : _products.Max(p => p.Id) + 1;
        _products.Add(product);
        return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
    }
}
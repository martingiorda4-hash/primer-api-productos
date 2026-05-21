using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebAPI.Controllers.DTO;
using WebAPI.Data;
using WebAPI.Models;

namespace WebAPI.Controllers
{
    public class APIController : Controller
    {
        private ApplicationDbContext _context;
        public APIController(ApplicationDbContext context)
        {
            this._context = context;
        }
        public string Index()
        {
            return "API is running";
        }

        public JsonResult ObtenerProductos()
        {
            List<productos_dto> lista = new List<productos_dto>();
            foreach (var item in _context.productos.Include(e => e.categoria).ToList())
            {
                lista.Add(new productos_dto
                {
                    Id = item.Id,
                    Nombre = item.Nombre,
                    CategoriaId = item.CategoriaId,
                    Categoria = item.categoria.Nombre,
                    Precio = item.Precio,
                    Marca = item.Marca
                });
            }
            return Json(lista);
        }
        public JsonResult ObtenerCategorias()
        {
            var categorias = _context.categorias.ToList();
            return Json(categorias);
        }
        public JsonResult ObtenerProducto(int id)
        {
            var prod = _context.productos.Include(e => e.categoria).Where(e => e.Id == id).FirstOrDefault();
            if (prod == null)
            {
                return Json(null);
            }

            var productoDto = new productos_dto
            {
                Id = prod.Id,
                Nombre = prod.Nombre,
                CategoriaId = prod.CategoriaId,
                Categoria = prod.categoria.Nombre,
                Precio = prod.Precio,
                Marca = prod.Marca
            };

            return Json(productoDto);
        }

        [HttpPost]
        public JsonResult CrearProducto([FromBody] Producto producto)
        {
            if (producto.Precio <= 0
                 && string.IsNullOrEmpty(producto.Nombre)
                 && string.IsNullOrEmpty(producto.Marca)
                 && !_context.categorias.Any(c => c.Id == producto.CategoriaId)
                 )
            {
                return Json(new { error = "Datos inválidos" });
            }
            _context.productos.Add(producto);
            _context.SaveChanges();
            return Json(new { message = "Producto creado exitosamente" });
        }

        [HttpPut]
        public JsonResult EditarProducto([FromBody] Producto producto)
        {
            var prod = _context.productos.Find(producto.Id);
            if (prod == null)
            {
             
                return Json(new { error = "Producto no encontrado" });
            }
            prod.Nombre = producto.Nombre;
            prod.Precio = producto.Precio;
            prod.Marca = producto.Marca;
            prod.CategoriaId = producto.CategoriaId;
            _context.SaveChanges();
            return Json(new { message = "Producto actualizado exitosamente" });
        }

        [HttpDelete]
        public JsonResult EliminarProducto(int id)
        {
            var prod = _context.productos.Find(id);
            if (prod == null)
            {
                return Json(new { error = "Producto no encontrado" });
            }
            _context.productos.Remove(prod);
            _context.SaveChanges();
            return Json(new { message = "Producto eliminado exitosamente" });
        }
    }
}

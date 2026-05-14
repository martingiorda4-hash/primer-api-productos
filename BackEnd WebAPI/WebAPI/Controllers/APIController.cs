using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebAPI.Controllers.DTO;
using WebAPI.Data;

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
            return "";
        }
        
        public JsonResult ObtenerProducto()
        {
            List<productos_dto> lista = new List<productos_dto>();
            foreach (var item in _context.productos.Include(e => e.categoria).ToList())
            {
                lista.Add(new productos_dto
                {
                    Nombre = item.Nombre,
                    Categoria = item.categoria.Nombre,
                    Precio = item.Precio,
                    Marca = item.Marca
                });
            }
            return Json(lista);
        }
    }
}

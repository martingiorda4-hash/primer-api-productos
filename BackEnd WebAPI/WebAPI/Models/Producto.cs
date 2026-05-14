using Microsoft.Identity.Client;

namespace WebAPI.Models
{
    public class Producto
    {
        public int Id { get; set; }
        public string Nombre { get; set; }  
        public int CategoriaId { get; set; } 
        public decimal Precio { get; set; }
        public string Marca { get; set; }   
        public bool Favorito { get; set; }
        public Categoria? categoria { get; set; }
    }
}

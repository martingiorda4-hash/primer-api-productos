namespace WebAPI.Controllers.DTO
{
    public class productos_dto
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Categoria { get; set; }
        public int CategoriaId { get; set; }
        public decimal Precio { get; set; }
        public string Marca { get; set; }
    }
}
    
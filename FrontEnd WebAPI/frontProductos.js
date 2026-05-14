async function listarProductos(){
    fetch("https://localhost:7026/API/ObtenerProducto")
    .then(Response => {
        if(Response.ok){
            return Response.json()
        }
        throw new Error(`Error HTTP: +${response.status}`);
        
        
    })
    .then(data => {
        console.log("Datos recibidos:", data);
        mostrarDatos(data);
    })
    .catch(error => alert("Error al obtener datos: " + error));
}
function mostrarDatos(datos){
    const lista = document.getElementById("listaProductos");
    lista.innerHTML = "";

    datos.forEach(itemProducto => {

        const columna = document.createElement("div");
        columna.classList.add("col-md-4", "mb-4");


        const card = document.createElement("div");
        card.classList.add("card","border-0","h-100", "p-3");
        card.style.borderRadius = "15px";

        const cardBody = document.createElement("div");
        cardBody.classList.add("card-body");

        const title = document.createElement("h5");
        title.classList.add("card-title", "font-weight-bold");
        title.textContent = itemProducto.nombre;

        const categoria = document.createElement("span");
        categoria.classList.add("badge", "badge-primary", "mb-2");
        categoria.textContent = itemProducto.categoria;

        const parraf = document.createElement("p");
        parraf.classList.add("card-text" , "text-muted");
        parraf.textContent = " - Marca: " + itemProducto.marca;

        const precio = document.createElement("p");
        precio.classList.add("text-success");
        precio.textContent = "Precio: $" + itemProducto.precio;

        card.appendChild(cardBody);

        cardBody.appendChild(categoria);
        cardBody.appendChild(title);
        cardBody.appendChild(parraf);
        cardBody.appendChild(precio);

        columna.appendChild(card);
    
        lista.appendChild(columna);
    })
}


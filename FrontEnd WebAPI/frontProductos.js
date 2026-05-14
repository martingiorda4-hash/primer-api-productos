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
        const card = document.createElement("div");
        card.classList.add("card", "mb-3");

        const cardBody = document.createElement("div");
        cardBody.classList.add("card-body");

        const title = document.createElement("h5");
        title.classList.add("card-title");
        title.textContent = itemProducto.nombre + " - " + itemProducto.categoria;

        const parraf = document.createElement("p");
        parraf.classList.add("card-text");
        parraf.textContent = "Precio: $" + itemProducto.precio + " - Marca: " + itemProducto.marca;

        card.appendChild(cardBody);
        cardBody.appendChild(title);
        cardBody.appendChild(parraf);
    
        lista.appendChild(card);
    })
}


//FUNCION DE LOGIN
function login(){
    var user = document.getElementById("username").value;
    var clave = document.getElementById("clave").value;
    const usuarioGuardado = JSON.parse(localStorage.getItem("usuarioRegistrado"));
    
            if(!user || !clave){
                alert("Debe ingresar un usuario y contraseña.");
                return;
            }
            
    if(usuarioGuardado && usuarioGuardado.usuario == user && usuarioGuardado.clave == clave){ // Verifica/compara si el usuario y la contraseña coinciden con los datos almacenados
            obj ={
                usuario: user,              //si los datos coinciden crea un objeto con los datos del usuario y lo guarda en el localStorage para mantener la sesión iniciada
                clave: clave
            }
            localStorage.setItem("login", JSON.stringify(obj));
            location.reload();
    }
    else{
        alert('Usuario o contraseña incorrectos.');
    }
}
//FUNCION PARA CREAR UNA CUENTA NUEVA
function crearCuenta(){
    var user = document.getElementById("newUsername").value;
    var clave = document.getElementById("newClave").value;
    var confirmarClave = document.getElementById("confirmarClave").value;
    var email = document.getElementById("newEmail").value;
    if(user && clave && clave === confirmarClave && email){
        obj ={
            usuario: user,
            clave: clave,
            email: email,
        }
        localStorage.setItem("usuarioRegistrado", JSON.stringify(obj));
        location.reload();
    }
    else{
        alert('Todos los campos y las contraseñas deben coincidir.');
    }
}
//OCULTA EL CONTENIDO SI NO HAY USUARIO LOGUEADO Y SI LO HAY MUESTRA EL NOMBRE DE USUARIO Y LA LISTA DE PRODUCTOS
document.addEventListener("DOMContentLoaded", function() {
    if(localStorage.getItem("login") == null){
        console.log("No hay usuario logueado.");
        document.getElementById("contenido").style.display = "none";
        document.getElementById("registrar").style.display = "none";
        document.getElementById("navbar").style.display = "none";

        //document.getElementById("registrar").style.display = "block";
        
    }
    else{
        document.getElementById("logeo").style.display = "none";
        document.getElementById("contenido").style.display = "flex";    
        document.getElementById("navbar").style.display = "flex ";
        //document.getElementById("registrar").style.display = "none";
        listarProductos();
        const user = JSON.parse(localStorage.getItem("login"));
        document.getElementById("usuario").innerText = user.usuario;    
    }
});

function mostrarRegistro(){
    document.getElementById("logeo").style.display = "none";
    document.getElementById("registrar").style.display = "flex";

}
function mostrarLogin(){
    document.getElementById("logeo").style.display = "flex";
    document.getElementById("registrar").style.display = "none";
    
}

//FUNCION PARA CERRAR SESION
function cerrarSesion(){
    localStorage.removeItem("login");
    location.reload();
}

//AL RECARGAR LA PAGINA SE CARGAN LAS CATEGORIAS EN EL SELECT
window.onload = function() {
    cargarCategorias();
}
//OBTENER LA LISTA DE PRODUCTOS
async function listarProductos(){
    fetch("https://localhost:7026/API/ObtenerProductos")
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
//AGREGAR UN NUEVO PRODUCTO
async function agregarProducto(){
    const producto = {
        Nombre: document.getElementById("nombre").value,
        CategoriaId: parseInt(document.getElementById("categoria").value),
        Precio: parseFloat(document.getElementById("precio").value),
        Marca: document.getElementById("marca").value
    };
    if(!producto.Nombre || !producto.CategoriaId || producto.Precio <=0 || !producto.Marca){
        alert("Por favor, complete todos los campos.");
        return;
    }

    const response = await fetch("https://localhost:7026/API/CrearProducto", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(producto)
    });  
    const data = await response.json();
    if(response.ok){
        alert("Producto creado correctamente.");
        listarProductos();
        cancelarCambios();
    }
    else{

        alert(data.error);
    }
} 

//EDITAR UN PRODUCTO EXISTENTE
async function guardarCambios() {
    const id = document.getElementById("id").value;
    const producto = {
        Id: parseInt(id),
        Nombre: document.getElementById("nombre").value,
        CategoriaId: parseInt(document.getElementById("categoria").value),
        Precio: parseFloat(document.getElementById("precio").value),
        Marca: document.getElementById("marca").value
    };
    if(!producto.Nombre || !producto.CategoriaId || producto.Precio <=0 || !producto.Marca){
        alert("Por favor, complete todos los campos.");
        return;
    }

    const response = await fetch("https://localhost:7026/API/EditarProducto/"+ id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(producto)
    });  
    const data = await response.json();
    if(response.ok){
        alert("Producto actualizado correctamente.");
        listarProductos();
        cancelarCambios();
    }
}
//BOTON CANCELAR CAMBIOS
function cancelarCambios(){
    document.getElementById("nombre").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("id").value = "";
    document.getElementById("agrega").style.display = "block";
    document.getElementById("guarda").style.display = "none";
    document.getElementById("cancela").style.display = "none";
}
//ELIMINAR UN PRODUCTO
async function eliminarProducto(id){
    if(confirm("¿Está seguro de eliminar este producto?")){
        const response = await fetch("https://localhost:7026/API/EliminarProducto/" + id, {
            method: "DELETE"
        });
        if(response.ok){
            alert("Producto eliminado correctamente.");
            listarProductos();
        }
    }
}


//CARGAR LOS DATOS DE UN PRODUCTO EN LOS CAMPOS PARA EDITAR
function cargarProducto(id){
    fetch("https://localhost:7026/API/ObtenerProducto/" + id)
    .then(Response => Response.json())
    .then(data => {
        document.getElementById("nombre").value = data.nombre;
        document.getElementById("categoria").value = data.categoriaId;
        document.getElementById("precio").value = data.precio;
        document.getElementById("marca").value = data.marca;
        document.getElementById("id").value = data.id;
        document.getElementById("agrega").style.display = "none";
        document.getElementById("guarda").style.display = "block";
        document.getElementById("cancela").style.display = "block";
    })
}

//OBTENER LAS CATEGORIAS PARA EL SELECT
async function cargarCategorias(){
    const response = await fetch("https://localhost:7026/API/ObtenerCategorias");
    const data = await response.json();

    const select = document.getElementById("categoria");
    data.forEach(categoria => {
        const option = document.createElement("option");
        option.value = categoria.id;
        option.textContent = categoria.nombre;
        select.appendChild(option);
    });
}
//MOSTRAR LOS PRODUCTOS EN LA INTERFAZ
async function mostrarDatos(datos){
    const lista = document.getElementById("listaProductos");
    lista.innerHTML = ""; // Limpia la lista 

    // Verifica si el objeto de datos está vacío
    if(Object.keys(datos).length === 0){
        lista.innerHTML = "<p style='color: #727171;'>No hay productos cargados.</p>";
        return;
    }

    datos.forEach(itemProducto => {

        const columna = document.createElement("div");
        columna.classList.add("mb-4");


        const card = document.createElement("div");
        card.classList.add("card","border-0","h-100", "p-3", "card-producto");
        card.style.borderRadius = "15px";
        card.style.width = "100%";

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

        const botonEditar = document.createElement("button");
        botonEditar.classList.add("btn", "btn-outline-secondary", "mt-2");
        botonEditar.textContent = "Editar";
        botonEditar.onclick = function() {cargarProducto(itemProducto.id); };

        const botonEliminar = document.createElement("button");
        botonEliminar.classList.add("btn", "btn-outline-danger", "mt-2");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.onclick = function() { eliminarProducto(itemProducto.id); };

        card.appendChild(cardBody);

        cardBody.appendChild(categoria);
        cardBody.appendChild(title);
        cardBody.appendChild(parraf);
        cardBody.appendChild(precio);
        cardBody.appendChild(botonEditar);
        cardBody.appendChild(botonEliminar);

        columna.appendChild(card);
    
        lista.appendChild(columna);
    })
}


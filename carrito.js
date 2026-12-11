
/* =========================================
   NOVAFLUX - CARRITO COMPARTIDO
   ========================================= */

const STORAGE_KEY = "novaflux_carrito";

let carrito = [];

/* =========================================
   CARGAR CARRITO
========================================= */

function cargarCarrito() {
    try {
        const datos = JSON.parse(localStorage.getItem(STORAGE_KEY));

        carrito = Array.isArray(datos) ? datos : [];

        // Normalizar los datos antiguos
        carrito = carrito.map(item => ({
            id: String(item.id || ""),
            nombre: String(item.nombre || "Videojuego"),
            precio: Number(item.precio) || 0,
            cantidad: Math.max(1, parseInt(item.cantidad) || 1)
        })).filter(item => item.id);
    } catch (error) {
        carrito = [];
    }
}

cargarCarrito();

/* =========================================
   GUARDAR CARRITO
========================================= */

function guardarCarrito() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
    actualizarCarrito();
}

/* =========================================
   AÑADIR PRODUCTO
========================================= */

function add(id, nombre, precio, cantidad = 1) {
    id = String(id || "").trim();
    nombre = String(nombre || "Videojuego").trim();

    precio = Number(
        String(precio ?? "").replace(",", ".")
    );

    cantidad = Math.max(1, parseInt(cantidad) || 1);

    if (!id) {
        console.error("No se puede añadir un producto sin identificador.");
        return;
    }

    if (!Number.isFinite(precio) || precio < 0) {
        console.error("El precio del producto no es válido:", precio);
        alert("No se ha podido añadir el videojuego porque su precio no es válido.");
        return;
    }

    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        productoExistente.cantidad += cantidad;
        productoExistente.precio = precio;
        productoExistente.nombre = nombre;
    } else {
        carrito.push({
            id,
            nombre,
            precio,
            cantidad
        });
    }

    guardarCarrito();

    console.log("Producto añadido:", nombre, precio);
}

/* =========================================
   ELIMINAR PRODUCTO
========================================= */

function remove(id) {
    carrito = carrito.filter(item => item.id !== String(id));
    guardarCarrito();
}

/* =========================================
   CAMBIAR CANTIDAD
========================================= */

function setQuantity(id, cantidad) {
    const producto = carrito.find(item => item.id === String(id));

    if (!producto) return;

    const nuevaCantidad = parseInt(cantidad);

    if (!Number.isFinite(nuevaCantidad) || nuevaCantidad <= 0) {
        remove(id);
        return;
    }

    producto.cantidad = Math.min(99, nuevaCantidad);

    guardarCarrito();
}

/* =========================================
   VACIAR CARRITO
========================================= */

function clearCart() {
    carrito = [];
    guardarCarrito();
}

/* =========================================
   CÁLCULOS
========================================= */

function totalQuantity() {
    return carrito.reduce(
        (total, item) => total + item.cantidad,
        0
    );
}

function totalPrice() {
    return carrito.reduce(
        (total, item) => total + item.precio * item.cantidad,
        0
    );
}

/* =========================================
   FORMATO DE PRECIOS
========================================= */

function formatoPrecio(precio) {
    return Number(precio).toLocaleString("es-ES", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " €";
}

/* =========================================
   ACTUALIZAR INTERFAZ
========================================= */

function actualizarCarrito() {
    const contadores = document.querySelectorAll("[data-cart-count]");
    const totales = document.querySelectorAll("[data-cart-total]");
    const contenedores = document.querySelectorAll("[data-cart-items]");

    contadores.forEach(elemento => {
        elemento.textContent = totalQuantity();
    });

    totales.forEach(elemento => {
        elemento.textContent = formatoPrecio(totalPrice());
    });

    contenedores.forEach(contenedor => {
        if (carrito.length === 0) {
            contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
            return;
        }

        contenedor.innerHTML = carrito.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${escaparHTML(item.nombre)}</strong>
                    <p>
                        ${item.cantidad} x ${formatoPrecio(item.precio)}
                    </p>
                </div>

                <div>
                    <strong>
                        ${formatoPrecio(item.precio * item.cantidad)}
                    </strong>

                    <button
                        type="button"
                        data-cart-remove="${escaparHTML(item.id)}"
                    >
                        Quitar
                    </button>
                </div>
            </div>
        `).join("");
    });
}

/* =========================================
   PROTEGER TEXTO HTML
========================================= */

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caracter]);
}

/* =========================================
   BOTONES DE AÑADIR Y ELIMINAR
========================================= */

document.addEventListener("click", function(event) {

    const botonAñadir = event.target.closest("[data-cart-add]");

    if (botonAñadir) {

        const bloque = botonAñadir.closest(".novaflux-product-action");

        const selector = bloque
            ? bloque.querySelector(".novaflux-quantity")
            : null;

        const cantidad = selector
            ? selector.value
            : (botonAñadir.dataset.quantity || 1);

        /*
           Compatibilidad con los dos formatos:

           data-nombre / data-precio
           data-name / data-price
        */

        const id = botonAñadir.dataset.id;

        const nombre =
            botonAñadir.dataset.nombre ||
            botonAñadir.dataset.name;

        const precio =
            botonAñadir.dataset.precio ||
            botonAñadir.dataset.price;

        add(id, nombre, precio, cantidad);

        return;
    }

    const botonEliminar = event.target.closest("[data-cart-remove]");

    if (botonEliminar) {
        remove(botonEliminar.dataset.cartRemove);
    }
});

/* =========================================
   SINCRONIZAR OTRAS PÁGINAS Y PESTAÑAS
========================================= */

window.addEventListener("storage", function(event) {
    if (event.key === STORAGE_KEY) {
        cargarCarrito();
        actualizarCarrito();
    }
});

/* =========================================
   INICIALIZACIÓN
========================================= */

document.addEventListener("DOMContentLoaded", function() {
    cargarCarrito();
    actualizarCarrito();
});

actualizarCarrito();

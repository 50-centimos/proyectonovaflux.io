
/* =========================================
   NOVAFLUX - BIBLIOTECA
   6 VIDEOJUEGOS POR PÁGINA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const catalogo = document.getElementById("catalogoVideojuegos");
    const paginacion = document.getElementById("paginacionBiblioteca");

    if (!catalogo || !paginacion) return;

    const JUEGOS_POR_PAGINA = 6;
    let paginaActual = 1;

    /*
      IMPORTANTE:
      Sustituiremos las rutas de portada por las
      originales cuando recuperemos el index antiguo.
    */

    const videojuegos = [
        {
            id: "true-crime-streets-of-la",
            nombre: "True Crime: Streets of L.A.",
            genero: "Acción / Mundo abierto",
            precio: 19.99,
            imagen: "",
            descripcion: "Explora Los Ángeles en una aventura de acción y mundo abierto."
        },
        {
            id: "olympic-imports-domina-la-ciudad",
            nombre: "Olympic Imports: Domina la ciudad",
            genero: "Conducción / Mundo abierto",
            precio: 19.99,
            imagen: "",
            descripcion: "Personaliza vehículos y domina las calles en esta experiencia de conducción."
        },
        {
            id: "bodycam",
            nombre: "Bodycam",
            genero: "Acción",
            precio: 19.99,
            imagen: "",
            descripcion: "Una experiencia de acción con una perspectiva visual inmersiva."
        }
    ];

    function crearTarjeta(juego) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-videojuego";

        const imagen = juego.imagen
            ? `<img src="${juego.imagen}" alt="Portada de ${juego.nombre}" loading="lazy">`
            : `<div class="portada-pendiente">Portada pendiente</div>`;

        tarjeta.innerHTML = `
            <div class="imagen-videojuego">
                ${imagen}
            </div>

            <div class="informacion-videojuego">
                <h3>${juego.nombre}</h3>

                <p class="genero-videojuego">
                    ${juego.genero}
                </p>

                <p class="descripcion-videojuego">
                    ${juego.descripcion}
                </p>

                <div class="pie-tarjeta">
                    <span class="precio-videojuego">
                        ${juego.precio.toFixed(2).replace(".", ",")} €
                    </span>

                    <a
                        class="boton-ver-juego"
                        href="ficha.html?id=${encodeURIComponent(juego.id)}">
                        Ver videojuego
                    </a>
                </div>
            </div>
        `;

        return tarjeta;
    }

    function mostrarVideojuegos() {

        catalogo.innerHTML = "";

        const inicio = (paginaActual - 1) * JUEGOS_POR_PAGINA;
        const final = inicio + JUEGOS_POR_PAGINA;

        videojuegos.slice(inicio, final).forEach(juego => {
            catalogo.appendChild(crearTarjeta(juego));
        });

        mostrarPaginacion();
    }

    function mostrarPaginacion() {

        paginacion.innerHTML = "";

        const totalPaginas = Math.max(
            1,
            Math.ceil(videojuegos.length / JUEGOS_POR_PAGINA)
        );

        const crearBoton = (texto, pagina, desactivado = false) => {

            const boton = document.createElement("button");

            boton.type = "button";
            boton.textContent = texto;
            boton.disabled = desactivado;

            if (pagina === paginaActual && texto !== "← Anterior" && texto !== "Siguiente →") {
                boton.classList.add("pagina-activa");
            }

            boton.addEventListener("click", () => {
                if (pagina < 1 || pagina > totalPaginas) return;

                paginaActual = pagina;
                mostrarVideojuegos();

                catalogo.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });

            return boton;
        };

        paginacion.appendChild(
            crearBoton("← Anterior", paginaActual - 1, paginaActual === 1)
        );

        for (let pagina = 1; pagina <= totalPaginas; pagina++) {
            paginacion.appendChild(
                crearBoton(String(pagina), pagina)
            );
        }

        paginacion.appendChild(
            crearBoton("Siguiente →", paginaActual + 1, paginaActual === totalPaginas)
        );
    }

    mostrarVideojuegos();

});

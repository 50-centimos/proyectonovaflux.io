
document.addEventListener("DOMContentLoaded", () => {
    const lienzo = document.getElementById("lienzo");
    const ctx = lienzo?.getContext("2d");

    if (!lienzo || !ctx) {
        console.error("No se ha encontrado el lienzo.");
        return;
    }

    // Herramientas
    const colorPincel = document.getElementById("colorPincel");
    const grosorPincel = document.getElementById("grosorPincel");
    const valorGrosor = document.getElementById("valorGrosor");

    const herramientaPincel = document.getElementById("herramientaPincel");
    const herramientaGoma = document.getElementById("herramientaGoma");

    const botonDeshacer = document.getElementById("deshacer");
    const botonLimpiar = document.getElementById("limpiar");
    const botonDescargar = document.getElementById("descargar");

    // Importación de imágenes
    const botonImportar = document.getElementById("importarImagen");
    const archivoImagen = document.getElementById("archivoImagen");

    let dibujando = false;
    let herramientaActual = "pincel";
    let ultimoPunto = null;

    // Historial para deshacer
    const historial = [];
    const MAX_HISTORIAL = 30;

    function guardarEstado() {
        if (historial.length >= MAX_HISTORIAL) {
            historial.shift();
        }

        historial.push(ctx.getImageData(0, 0, lienzo.width, lienzo.height));
    }

    function deshacer() {
        if (historial.length === 0) return;

        const estadoAnterior = historial.pop();
        ctx.putImageData(estadoAnterior, 0, 0);
    }

    // Guardar el estado inicial
    guardarEstado();

    // Configuración del pincel
    function configurarPincel() {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = grosorPincel ? Number(grosorPincel.value) : 5;

        if (herramientaActual === "goma") {
            ctx.globalCompositeOperation = "destination-out";
            ctx.strokeStyle = "rgba(0,0,0,1)";
        } else {
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = colorPincel ? colorPincel.value : "#000000";
        }
    }

    // Obtener posición del ratón o del dedo
    function obtenerPosicion(evento) {
        const rect = lienzo.getBoundingClientRect();

        return {
            x: (evento.clientX - rect.left) * (lienzo.width / rect.width),
            y: (evento.clientY - rect.top) * (lienzo.height / rect.height)
        };
    }

    // Comenzar dibujo
    function comenzarDibujo(evento) {
        evento.preventDefault();

        dibujando = true;
        ultimoPunto = obtenerPosicion(evento);

        configurarPincel();

        ctx.beginPath();
        ctx.moveTo(ultimoPunto.x, ultimoPunto.y);
        ctx.lineTo(ultimoPunto.x + 0.1, ultimoPunto.y + 0.1);
        ctx.stroke();
    }

    // Dibujar
    function dibujar(evento) {
        if (!dibujando) return;

        evento.preventDefault();

        const posicion = obtenerPosicion(evento);

        configurarPincel();

        ctx.beginPath();
        ctx.moveTo(ultimoPunto.x, ultimoPunto.y);
        ctx.lineTo(posicion.x, posicion.y);
        ctx.stroke();

        ultimoPunto = posicion;
    }

    // Terminar dibujo
    function terminarDibujo() {
        if (!dibujando) return;

        dibujando = false;
        ultimoPunto = null;

        ctx.globalCompositeOperation = "source-over";
        guardarEstado();
    }

    lienzo.addEventListener("pointerdown", comenzarDibujo);
    lienzo.addEventListener("pointermove", dibujar);
    lienzo.addEventListener("pointerup", terminarDibujo);
    lienzo.addEventListener("pointercancel", terminarDibujo);
    lienzo.addEventListener("pointerleave", terminarDibujo);

    // Cambiar grosor
    if (grosorPincel) {
        grosorPincel.addEventListener("input", () => {
            if (valorGrosor) {
                valorGrosor.textContent = grosorPincel.value;
            }
        });
    }

    // Seleccionar pincel
    if (herramientaPincel) {
        herramientaPincel.addEventListener("click", () => {
            herramientaActual = "pincel";
        });
    }

    // Seleccionar goma
    if (herramientaGoma) {
        herramientaGoma.addEventListener("click", () => {
            herramientaActual = "goma";
        });
    }

    // Deshacer
    if (botonDeshacer) {
        botonDeshacer.addEventListener("click", deshacer);
    }

    // Limpiar lienzo
    if (botonLimpiar) {
        botonLimpiar.addEventListener("click", () => {
            guardarEstado();
            ctx.clearRect(0, 0, lienzo.width, lienzo.height);
            guardarEstado();
        });
    }

    // Descargar diseño
    if (botonDescargar) {
        botonDescargar.addEventListener("click", () => {
            const enlace = document.createElement("a");
            enlace.download = "diseño-novaflux.png";
            enlace.href = lienzo.toDataURL("image/png");
            enlace.click();
        });
    }

    // =========================================
    // IMPORTAR IMÁGENES DESDE EL ORDENADOR
    // =========================================

    if (botonImportar && archivoImagen) {

        // Abrir el selector de archivos
        botonImportar.addEventListener("click", () => {
            archivoImagen.click();
        });

        // Cargar las imágenes seleccionadas
        archivoImagen.addEventListener("change", async () => {
            const archivos = Array.from(archivoImagen.files || []);

            if (archivos.length === 0) return;

            for (const archivo of archivos) {
                if (!archivo.type.startsWith("image/")) {
                    continue;
                }

                const imagen = new Image();
                const url = URL.createObjectURL(archivo);

                try {
                    await new Promise((resolve, reject) => {
                        imagen.onload = resolve;
                        imagen.onerror = reject;
                        imagen.src = url;
                    });

                    guardarEstado();

                    // Ajustar la imagen al tamaño del lienzo
                    const margen = 40;
                    const anchoMaximo = lienzo.width * 0.8;
                    const altoMaximo = lienzo.height * 0.8;

                    const escala = Math.min(
                        anchoMaximo / imagen.naturalWidth,
                        altoMaximo / imagen.naturalHeight,
                        1
                    );

                    const ancho = imagen.naturalWidth * escala;
                    const alto = imagen.naturalHeight * escala;

                    // Colocar la imagen centrada
                    const x = (lienzo.width - ancho) / 2;
                    const y = (lienzo.height - alto) / 2;

                    ctx.globalCompositeOperation = "source-over";
                    ctx.drawImage(imagen, x, y, ancho, alto);

                    guardarEstado();

                } catch (error) {
                    console.error("No se pudo cargar la imagen:", archivo.name);
                    alert("No se ha podido cargar: " + archivo.name);
                } finally {
                    URL.revokeObjectURL(url);
                }
            }

            // Permitir seleccionar de nuevo el mismo archivo
            archivoImagen.value = "";
        });
    }

    console.log("Taller de diseño NovaFlux cargado correctamente.");
});

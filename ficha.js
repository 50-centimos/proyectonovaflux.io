(() => {
  const id = new URLSearchParams(window.location.search).get("id");
  const juego = window.JUEGOS.find(item => item.id === id);
  const nombre = document.getElementById("nombreJuego");

  if (!juego) {
    nombre.textContent = "Videojuego no encontrado";
    document.getElementById("descripcion").textContent =
      "No se ha encontrado este título. Vuelve a la biblioteca para elegir otro.";
    return;
  }

  document.title = "NovaFlux | " + juego.nombre;
  nombre.textContent = juego.nombre;
  document.getElementById("anioJuego").textContent = juego.anio;
  document.getElementById("generoHero").textContent = juego.genero;
  document.getElementById("descripcion").textContent = juego.descripcion;
  document.getElementById("genero").textContent = juego.genero;
  document.getElementById("plataformas").textContent = juego.plataformas;
  document.getElementById("modo").textContent = juego.modo;
  document.getElementById("duracion").textContent = juego.duracion;
  document.getElementById("precio").textContent =
    juego.precio.toFixed(2).replace(".", ",") + " € (IVA incluido, precio orientativo)";

  const imagen = document.getElementById("imagenJuego");
  imagen.src = juego.imagen;
  imagen.alt = juego.imagenAlt;
  imagen.onerror = () => {
    imagen.removeAttribute("src");
    imagen.alt = "Imagen no disponible";
    imagen.parentElement.style.display = "grid";
    imagen.parentElement.style.placeItems = "center";
    imagen.parentElement.textContent = "Imagen no disponible";
  };

  const lista = document.getElementById("detalles");
  juego.detalles.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
  });

  if (Array.isArray(juego.galeria) && juego.galeria.length) {
    const bloqueGaleria = document.getElementById("bloqueGaleria");
    const galeria = document.getElementById("galeriaJuego");
    bloqueGaleria.style.display = "block";
    juego.galeria.forEach((archivo, indice) => {
      const figura = document.createElement("figure");
      const foto = document.createElement("img");
      foto.src = archivo;
      foto.alt = "Imagen " + (indice + 1) + " de " + juego.nombre;
      foto.loading = "lazy";
      foto.addEventListener("click", () => window.open(archivo, "_blank", "noopener"));
      const pie = document.createElement("figcaption");
      pie.textContent = "Imagen " + (indice + 1);
      figura.append(foto, pie);
      galeria.appendChild(figura);
    });
  }

  const zonaTrailer = document.getElementById("trailerJuego");
  if (juego.trailer) {
    zonaTrailer.className = "video-wrap";
    const video = document.createElement("iframe");
    video.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(juego.trailer);
    video.title = "Tráiler de " + juego.nombre;
    video.loading = "lazy";
    video.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    video.allowFullscreen = true;
    zonaTrailer.appendChild(video);
  }

  if (juego.taller) {
    document.getElementById("enlaceTaller").style.display = "inline-block";
  }
})();
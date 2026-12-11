
/* =========================================
   NOVAFLUX - ESTILOS DE LA BIBLIOTECA
========================================= */

.biblioteca-principal {
    width: 92%;
    max-width: 1450px;
    margin: 35px auto;
    padding: 25px;
    background: rgba(0, 0, 0, 0.78);
    border: 1px solid #804ea1;
    border-radius: 15px;
    box-shadow: 0 0 25px rgba(168, 85, 247, 0.25);
}

/* INTRODUCCIÓN */

.biblioteca-intro {
    text-align: center;
    padding: 25px;
    margin-bottom: 30px;
    background: rgba(88, 28, 135, 0.35);
    border: 1px solid #b897d6;
    border-radius: 12px;
}

.biblioteca-intro h2 {
    color: #d8b4fe;
    font-family: 'Orbitron', sans-serif;
    margin-bottom: 15px;
}

.biblioteca-intro p {
    color: white;
    margin: 10px 0;
}

/* CUADRÍCULA */

.catalogo-videojuegos {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
    margin: 25px 0;
}

/* TARJETAS */

.tarjeta-videojuego {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: linear-gradient(
        145deg,
        rgba(65, 25, 85, 0.97),
        rgba(15, 10, 20, 0.98)
    );
    border: 1px solid #9e7eb1;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
    transition: transform 0.25s, box-shadow 0.25s;
}

.tarjeta-videojuego:hover {
    transform: translateY(-6px);
    box-shadow: 0 0 20px rgba(184, 151, 214, 0.5);
}

/* PORTADAS */

.imagen-videojuego {
    width: 100%;
    height: 260px;
    overflow: hidden;
    background: #100b16;
    border-bottom: 2px solid #9e7eb1;
}

.imagen-videojuego img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s;
}

.tarjeta-videojuego:hover .imagen-videojuego img {
    transform: scale(1.05);
}

.portada-pendiente {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #b897d6;
    font-family: 'Orbitron', sans-serif;
    background: #17101d;
}

/* INFORMACIÓN */

.informacion-videojuego {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 18px;
}

.informacion-videojuego h3 {
    color: #d8b4fe;
    font-family: 'Orbitron', sans-serif;
    font-size: 17px;
    margin-bottom: 12px;
}

.genero-videojuego {
    color: #c59be5;
    margin-bottom: 12px;
}

.descripcion-videojuego {
    color: #f1f1f1;
    line-height: 1.5;
    margin-bottom: 20px;
}

/* PRECIO Y BOTÓN */

.pie-tarjeta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: auto;
    flex-wrap: wrap;
}

.precio-videojuego {
    color: #d8b4fe;
    font-size: 19px;
    font-weight: bold;
}

.boton-ver-juego {
    display: inline-block;
    padding: 10px 15px;
    color: white !important;
    background: #804ea1;
    border: 1px solid #d8b4fe;
    border-radius: 7px;
    text-decoration: none;
    transition: 0.2s;
}

.boton-ver-juego:hover {
    background: #9e7eb1;
    color: black !important;
}

/* PAGINACIÓN */

.paginacion-biblioteca {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin: 35px 0;
}

.paginacion-biblioteca button {
    padding: 10px 16px;
    color: white;
    background: #321743;
    border: 1px solid #b897d6;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
}

.paginacion-biblioteca button:hover:not(:disabled),
.paginacion-biblioteca button.pagina-activa {
    background: #9e7eb1;
    color: black;
}

.paginacion-biblioteca button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

/* PIE */

.biblioteca-pie {
    text-align: center;
    color: #d8b4fe;
    padding: 20px;
    border-top: 1px solid #804ea1;
}

/* MARCAS */

.contenedor-marcas {
    margin-top: 30px;
}

.marcas-fondo {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    padding: 20px;
    background: rgba(0, 0, 0, 0.8);
    border-radius: 10px;
}

.marcas-fondo img {
    max-width: 150px;
    max-height: 65px;
    object-fit: contain;
}

/* RESPONSIVE */

@media (max-width: 900px) {
    .catalogo-videojuegos {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 600px) {
    .biblioteca-principal {
        width: 96%;
        padding: 12px;
    }

    .catalogo-videojuegos {
        grid-template-columns: 1fr;
    }

    .imagen-videojuego {
        height: 240px;
    }
}

const peliculas = [
    {
        titulo: "Intensamente 2",
        genero: "Animación",
        anio: "2024",
        imagen: "https://lumiere-a.akamaihd.net/v1/images/poster_intensamente_2_7e4c0ab9.jpeg?region=0%2C0%2C800%2C1000",
        calificacion: 5
    },
    {
        titulo: "Deadpool y Wolverine",
        genero: "Acción",
        anio: "2024",
        imagen: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
        calificacion: 10
    },
    {
        titulo: "Robot salvaje",
        genero: "Animación",
        anio: "2024",
        imagen: "https://image.tmdb.org/t/p/w500/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg",
        calificacion: 9
    },
    {
        titulo: "Kung Fu Panda 4",
        genero: "Aventura",
        anio: "2024",
        imagen: "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
        calificacion: 8
    },
    {
        titulo: "Mi villano favorito 4",
        genero: "Comedia",
        anio: "2024",
        imagen: "https://image.tmdb.org/t/p/w500/wWba3TaojhK7NdycRhoQpsG0FaH.jpg",
        calificacion: 7
    },
    {
        titulo: "Moana 2",
        genero: "Aventura",
        anio: "2024",
        imagen: "https://image.tmdb.org/t/p/w500/aLVkiINlIeCkcZIzb7XHzPYgO6L.jpg",
        calificacion: 6.7
    }
];


const cartelera = document.getElementById("cartelera");

function mostrarPeliculas(genero) {


    let resultado;


    if (genero === "Todas") {
        resultado = peliculas;
    } else {
        resultado = peliculas.filter(pelicula => {
            return pelicula.genero === genero;
        });
    }


    const tarjetas = resultado.map(pelicula => {


        return `
            <article class="pelicula">
                <img src="${pelicula.imagen}" alt="${pelicula.titulo}">
                <h2>${pelicula.titulo}</h2>
                <p>Género: ${pelicula.genero}</p>
                <p>Año: ${pelicula.anio}</p>
            </article>
        `;
    });


    cartelera.innerHTML = tarjetas.join("");
}



mostrarPeliculas("Todas");
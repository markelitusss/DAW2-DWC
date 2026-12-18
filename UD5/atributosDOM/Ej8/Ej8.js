const juegos = [
    {
        "nombre": "Hollow Knight",
        "precio": 15,
        "stock": 4
    },
    {
        "nombre": "Celeste",
        "precio": 20,
        "stock": 0
    },
    {
        "nombre": "Hades",
        "precio": 25,
        "stock": 2
    }
];

const catalogo = document.getElementById("catalogo");

juegos.forEach(juego => {
    const tarjeta = document.createElement("article");
    const nombre = document.createElement("h3");
    const precio = document.createElement("p");
    const boton = document.createElement("button");
    nombre.textContent = juego.nombre;
    precio.textContent = juego.precio + " €";
    boton.textContent = "Comprar";

    if (juego.stock === 0) {
        boton.classList.add("agotado");
        boton.toggleAttribute("disabled");
    }

    tarjeta.append(nombre);
    tarjeta.append(precio);
    tarjeta.append(boton);
    tarjeta.setAttribute("data-stock", juego.stock);
    catalogo.append(tarjeta);
})
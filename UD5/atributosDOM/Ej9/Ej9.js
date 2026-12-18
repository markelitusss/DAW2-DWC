const disponibles = document.createElement("section");
const prestados = document.createElement("section");
const tituloDisponibles = document.createElement("h2");
tituloDisponibles.textContent = "Disponibles"

const tituloPrestados = document.createElement("h2");
tituloPrestados.textContent = "Prestados"


disponibles.append(tituloDisponibles);
disponibles.append(document.createElement("ul"));

prestados.append(tituloPrestados);
prestados.append(document.createElement("ul"));

const libros = document.querySelectorAll("li");
for (const l of libros) {
    if (l.dataset.disponible === "si") {
        disponibles.children[1].append(l);
    }
    else {
        l.classList.add("prestado");
        prestados.children[1].append(l);
    }
}

document.getElementById("libros").replaceWith(disponibles, prestados);

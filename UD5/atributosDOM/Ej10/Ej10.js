const jugadores = [...document.getElementsByTagName("li")];

const titulares = jugadores.filter(jugador => jugador.dataset.titular === "si");
titulares.sort((a, b) => a.dataset.dorsal - b.dataset.dorsal);

const titulo = document.createElement("h2");
titulo.textContent = "Titulares";

const listaTitulares = document.createElement("ol");

for (const t of titulares) {
    t.classList.add("titular");
    t.textContent = t.dataset.dorsal + " - " + t.textContent;
    listaTitulares.append(t);
}

const plantilla = document.getElementById("plantilla")
plantilla.before(listaTitulares);
listaTitulares.before(titulo);

plantilla.id = "suplentes";
const tituloS = document.createElement("h2");
tituloS.textContent = "Suplentes";
plantilla.before(tituloS);
for (const p of plantilla.children) {
    p.classList.add("suplente");
}

document.getElementById("resumen").textContent = "Resumen: " + listaTitulares.children.length + " titulares y " + plantilla.children.length + " suplente(s)";
const catalogo = document.getElementById("catalogo");
const parrafos = document.getElementsByTagName("p");
const destacados = document.getElementsByClassName("destacado");

const primeroDestacado = catalogo.querySelector(".destacado");
const destacadosCatalogo = catalogo.querySelectorAll(".destacado");
const parrafosDirectos = document.querySelectorAll("#catalogo > p");

console.log(parrafos.length + " párrafos");
console.log(destacados.length + " destacados");
console.log("Primer producto destacado: " + primeroDestacado.textContent);
console.log("Productos destacados del catálogo:");
for (const i of destacadosCatalogo) {
    console.log(i.textContent);
}
console.log("Hijos directos de tipo p: ");
for (const i of parrafosDirectos) {
    console.log(i.textContent);
}
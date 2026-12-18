const leidos = document.querySelectorAll(".leido");

for (const l of leidos) {
    l.remove();
}

const avisos = document.getElementById("avisos");

for (const a of avisos.children) {
    a.classList.remove("pendiente");
    a.classList.add("revisado");
}

avisos.prepend(avisos.lastElementChild);
document.getElementById("resumen").textContent = "Número de avisos: " + avisos.children.length;
const plazas = document.getElementsByClassName("plaza");
let ocupadas = 0;

plazas[0].classList.toggle("libre", false);
plazas[0].classList.toggle("ocupada", true);
plazas[1].classList.toggle("ocupada", false);
plazas[1].classList.toggle("libre", true);
plazas[2].classList.toggle("libre", false);
plazas[2].classList.toggle("ocupada", true);

for (const plaza of plazas) {
    plaza.classList.add("revisada");
    if (plaza.classList.contains("ocupada")) {
        ocupadas++;
    }
}

for (const plaza of plazas) {
    console.log("Plaza " + parseInt(plaza.dataset.id) + ": " + plaza.classList);
}

console.log("Ocupadas: " + ocupadas);


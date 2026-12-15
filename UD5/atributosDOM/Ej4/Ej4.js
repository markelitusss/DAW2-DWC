const nombre = document.getElementById("nombre");
const seguro = document.getElementById("seguro");
const confirmar = document.getElementById("confirmar");

nombre.value = "Laura Pérez";
seguro.toggleAttribute("checked");
confirmar.toggleAttribute("disabled");

console.log(nombre.getAttribute("value"), nombre.value);
console.log(seguro.hasAttribute("checked"), seguro.checked);

// crea el atributo disabled con valor "false", se deshabilita el botón igualmente
confirmar.setAttribute("disabled", "false");
confirmar.removeAttribute("disabled");
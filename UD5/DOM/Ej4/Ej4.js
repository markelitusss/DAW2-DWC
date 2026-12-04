const actual = document.getElementById("actual");
const anterior = actual.previousElementSibling;
const siguiente = actual.nextElementSibling;
const padre = actual.parentElement;
const primera = padre.firstElementChild;
const ultima  = padre.lastElementChild;
const total = padre.children.length;

console.log("Anterior: " + anterior.textContent);
console.log("Siguiente: " + siguiente.textContent);
console.log("Primera: " + primera.textContent);
console.log("Última: " + ultima.textContent);
console.log("Total: " + total);
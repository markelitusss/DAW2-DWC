const panel = document.getElementById("incidencias");
const informe = document.getElementById("informe"); 

console.log(panel.innerHTML);
console.log(panel.textContent);
console.log(panel.innerText);

informe.innerText = `\nIncidencias activas\n ${panel.innerText}`;
// no aparece la nota porque innerText no incluye las etiquetas HTML, solo el texto

const equipos = document.querySelectorAll("#equipos li"); // así podemos utilizar forEach
const listaClasificacion = document.getElementById('clasificacion');
const lider = document.getElementById("lider");
const clasificacion = [];

equipos.forEach(li => {
  const equipo = li.children;
  const nombre = equipo[0].textContent;
  const victorias = parseInt(equipo[1].textContent);
  const empates = parseInt(equipo[2].textContent);

  const puntos = (victorias * 3) + (empates * 1)
  clasificacion.push({ nombre, puntos });
});

clasificacion.sort((a, b) => b.puntos - a.puntos);

let htmlClasificacion = "";

clasificacion.forEach(equipo => {
  htmlClasificacion += `<li>${equipo.nombre} - ${equipo.puntos} puntos</li>`;
});

listaClasificacion.innerHTML = htmlClasificacion;
lider.textContent = `Líder: ${clasificacion[0].nombre}.`;
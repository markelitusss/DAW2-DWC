const vuelos = document.getElementById("vuelos");
vuelos.firstElementChild.textContent = "ALC-101: Embarcando";

const vueloNuevo = document.createElement("li");
vueloNuevo.textContent = "ALC-202: Retrasado";

vueloNuevo.setAttribute("id", vuelos.children[1].getAttribute("id"));
vuelos.children[1].replaceWith(vueloNuevo);
vuelos.children[2].remove();
vuelos.prepend(vuelos.lastElementChild);
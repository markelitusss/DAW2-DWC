const entradas = document.getElementById("entradas");

const clonEntrada = entradas.firstElementChild.cloneNode(true);
entradas.appendChild(clonEntrada);

entradas.lastElementChild.id = "e102";
entradas.lastElementChild.dataset.precio = "55";
entradas.lastElementChild.firstElementChild.textContent = "Entrada VIP";
entradas.lastElementChild.lastElementChild.textContent = "55 €";
entradas.lastElementChild.classList.replace("normal", "vip");
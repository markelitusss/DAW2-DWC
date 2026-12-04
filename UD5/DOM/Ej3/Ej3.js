const pedidos = document.getElementsByTagName("li");
const nodosPedidos = document.querySelectorAll("ul li");

console.log("Antes:");
console.log(pedidos.length);
console.log(nodosPedidos.length);

const listaPedidos = document.getElementById("pedidos");
listaPedidos.innerHTML += '<li class="pedido">PED-103</li>';

console.log("Después:");
console.log(pedidos.length);
console.log(nodosPedidos.length);

console.log("HTMLCollection:");
for (const i of pedidos) {
    console.log(i.textContent);
}

console.log("NodeList:");
for (const i of nodosPedidos) {
    console.log(i.textContent);
}

// HTMLCollection es una colección dinámica (se actualiza en tiempo real)
// NodeList es igual que HTMLCollection pero si se obtiee de querySelectorAll() es estática
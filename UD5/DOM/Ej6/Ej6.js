const ficha = {
    "nombre": "Auriculares inalámbricos",
    "precio": 60,
    "descuento": 25,
    "stock": 8
}

const precioFinal = ficha.precio * (1 - ficha.descuento / 100);
document.getElementById("ficha").innerHTML = `
    <h2>${ficha.nombre}</h2>
    <del>${ficha.precio} €</del>
    <strong>&nbsp${precioFinal} €</strong>
    <p>Stock: ${ficha.stock} unidades</p>
`;
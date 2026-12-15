const filas = [...document.getElementsByTagName("tr")];
const total = document.getElementById("total");
const datosFilas = filas.map(fila => fila.children);
const precios = [];
let contadorFila = 0;

for (const i of datosFilas) {
    let contador = 1;
    for (const j of i) {
        if (contador === 2) {
            precios.push(parseInt(j.textContent));
        }
        if (contador === 3) {
            precios[contadorFila] *= parseInt(j.textContent);
        }
        contador++;
    }
    contadorFila++;
}

const suma = precios.reduce((sum, valor) => sum += valor, 0);
total.textContent = "Total: " + suma + " €";
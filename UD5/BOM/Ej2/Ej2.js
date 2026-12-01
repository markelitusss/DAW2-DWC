const ventana = open("", "ventana", "_blank");

const resize = prompt("Introduce un procentaje para redimensionar la ventana");
console.log("Esperando respuesta");

if (resize !== null && !isNaN(parseInt(resize))) {
    console.log("Respuesta válida");

    const conf = confirm("Seguro que quieres redimensionar por un " + resize + "% ?");
    console.log("Esperando confirmación");

    if (conf) {
        if (resize < 100) {
            ventana.resizeBy(ventana.outerWidth * (resize - 100) / 100, ventana.outerHeight * (resize - 100) / 100);
        }
        else {
            ventana.resizeBy(ventana.outerWidth * (resize - 100) / 100, ventana.outerHeight * (resize - 100) / 100);
        }
        console.log("Ventana redimensionada correctamente");
    }
    else {
        console.log("Acción cancelada");
    }
}
else {
    console.log("Parametro inválido");
}
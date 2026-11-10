// Genera el prompt y los resultados

const textoInput = "Introduce un número (1-9)\n\n1. Artistas solistas\n2. Artistas con la misma edad\n3. Número de artistas que tocan cada instrumento\n4. Número de artistas por género\n5. Artistas con más de X discos\n6. Artista con más entradas vendidas\n7. Artista con mayor recaudación\n8. Artistas con al menos un disco en un año X\n9. Artista con más copias vendidas";
const input = parseInt(prompt(textoInput));

if (isNaN(input) || input < 1 || input > 9) {
    alert("Valor inválido. Recarga la página para volver a intentar");
}
else {
    // para cada número ejecuta una función
    // las funciones 2, 5 y 8 requieren input adicional
    switch (input) {
        case 1: 
            alert("Resultado generado en la consola");
            console.log(artistasSolistas(artistas)); 
            break;
        case 2: 
            const edad = parseInt(prompt("Introduce la edad para buscar"));
            if (isNaN(edad) || edad < 1) {
                alert("Edad inválida. Recarga la página para volver a intentar");
            }
            else {
                alert("Resultado generado en la consola");
                console.log(artistasPorEdad(artistas, edad));
            }
            break;
        case 3:
            alert("Resultado generado en la consola");
            console.log(cantidadDeArtistasPorIntstrumento(artistas));
            break;
        case 4:
            alert("Resultado generado en la consola");
            console.log(cantidadDeArtistasPorGenero(artistas))
            break;
        case 5:
            const discos = parseInt(prompt("Introduce el número mínimo de discos"));
            if (isNaN(discos) || discos < 1) {
                alert("Número inválido. Recarga la página para volver a intentar");
            }
            else {
                alert("Resultado generado en la consola");
                console.log(artistasConMasDiscosQue(artistas, discos));
            }
            break;
        case 6:
            alert("Resultado generado en la consola");
            console.log(artistaConMasEntradasVendidas(artistas));
            break;
        case 7:
            alert("Resultado generado en la consola");
            console.log(artistaConMayorRecaudacion(artistas));
            break;
        case 8:
            const anyo = parseInt(prompt("Introduce el año para buscar"));
            if (isNaN(anyo) || anyo < 1) {
                alert("Número inválido. Recarga la página para volver a intentar");
            }
            else {
                alert("Resultado generado en la consola");
                console.log(artistasConDiscoEnAnyo(artistas, anyo));
            }
            break;
        case 9:
            alert("Resultado generado en la consola");
            console.log(artistasConMasCopias(artistas));
            break;
    }
}


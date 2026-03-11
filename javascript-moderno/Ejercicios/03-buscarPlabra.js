
function coincidencias(frase, busqueda) {

    let textoLimpio = frase
        .toLowerCase() // Convierte a minúscula
        .replace(/[!¡,.*$%()]/gi, '');  // expreción regular; gi = global indistinta, si es mayus, minus lo que sea

    let palabraBusqueda = busqueda.toLowerCase();

    let palabras = textoLimpio.split(' ');

    let resultado = 0;

    for (let palabra of palabras) {
        if (palabra === palabraBusqueda) {
            resultado++;
        }
    }

    return resultado;
}

console.log(
    coincidencias('Hola Elias, soy elias sierra', 'Elias')
);
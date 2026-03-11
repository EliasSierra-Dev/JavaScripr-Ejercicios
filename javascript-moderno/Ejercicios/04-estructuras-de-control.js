

function invertirTexto(texto){

    let invertido = '';

    for (let letra of texto) {
        invertido = letra + invertido;
    }

    return invertido;
}

console.log(invertirTexto('elias sierra atencia'));


//! Forma mas pro

function invertirString(texto) {
    return texto.split('').reverse().join('');
}

console.log(invertirString('Ingeniero de sistemas'));
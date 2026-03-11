
function invertirNumero(numero) {

    let invertido = parseInt(numero
                            .toString() // Comvierte de int a String
                            .split('') // separa los elementos
                            .reverse() // les da la vuelta
                            .join(''))  // une los elementos
                            * Math.sign(numero); // Sacamos el simbolo tiene un número (- , +)

    return invertido;
    
}

console.log(invertirNumero(-4215));
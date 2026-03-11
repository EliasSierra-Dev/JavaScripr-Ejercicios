

//Enunciado

/*
    Dado una cadena de texto, comprobar si es políndromo o no
    los políndromos son palabras qeue se leen igual aun estando invertidas
    Ejemplo, ana, bod, otto, allivessevilla
*/

function palindromo(nombre) {

    let nombreInvertido = nombre.split('') // separamos los elementos 
                                .reverse() // revertimos elemento
                                .join('') // Unimos los elementos
                                ;

    if (nombre === nombreInvertido) {
        console.log('Es palíndromo');
     } else {
        console.log('No es palíndromo');
     }
    
     
}

palindromo('ana');


// Utilizando operador ternario 

function compararPalindromo(nombre){

    let nuevoNombre = nombre.split('').reverse().join('');

    (nombre === nuevoNombre ?
     console.log('Es palíndromo')
         : console.log('No es palíndromo'));
 
}

compararPalindromo('pedro0')
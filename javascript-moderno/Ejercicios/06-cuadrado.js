

// Bibujar un cuadrado hgueco con asteriscos

function lados(numero) {

    let lado = '';

    for (let i = 0; i < numero; i++) {
        lado += '*' //Pinta la parte de arriba
    }

    return lado;
}

function cuadrado(numero) {

    let dibujo = lados(numero) + '\n';

    let contenido = '*'; 

    for (let i = 0; i < numero - 2; i++) {
        contenido = '*'

        for (let x = 0; x < (numero - 2); x++) {
            contenido += ' '
        }
        contenido += '*' 
        dibujo += contenido + '\n';
    }
    
    dibujo += lados(numero); //pinta la parte de abajo
    return dibujo
}

console.log(cuadrado(4));


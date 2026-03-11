// Función con parámetros
function saludo(nombre, edad) {
    return 'Hola ' + nombre + 'tines ' + edad;

}

console.log (saludo('Elias', 31));


// Función con parámetros por default

function sumar(a = 30, b = 5){
    return a + b;
}

console.log(sumar( ));

// Funciones de flecha o Arrow funtiosn

const saludo1 = (nombre, edad, profesion) => 'Hola ' + nombre + ' tienes ' + edad + ' y eres ' + profesion;

console.log(saludo1('elias', 31, 'ing'));

// Otro ejemplo 
const saludo2 = nombre => 'Hola ' + nombre ;

console.log(saludo2('Mathi'));
console.log(saludo2('Matteo'));

// Otro ejemplo 
const funcionSumar = ( numero1, numero2)  => {
    return numero1 + numero2;
}

console.log(funcionSumar(20 ,50));


// otro ejemplo

const enviarSaludo = (nombre, pais) => {

    let contienente = 'Europa';

    if (pais !== 'España') {
        contienente = 'Asia';
    }
    return 'Hola, te mando un saludo' + nombre + ' ' + 'desde ' + pais + 'y el contienente es ' + contienente
}

console.log(enviarSaludo('ELias', 'Colombia'));

// Funciones de flecha cómo método y this

let tienda = {
    nombre: 'GAES',
    videoJuego: ['GTA', 'WWE', 'FIFA'],
    mostrar: function(){
        console.log(this.nombre); // Funciona con el metodo this
    },
    mostrar2(){
   this.videoJuego.forEach( juego => {
    if(juego === 'GTA'){
        console.log('El mejor juego del mundo');
    } 
    console.log(juego);
   })
    },
    mostrar3: () => {
        console.log(this.nombre); // NO Funciona con el metodo this: undefined
         console.log(tienda.nombre); // SI Funciona con el metodo this

    }
};

//tienda.mostrar();
tienda.mostrar2();
//tienda.mostrar3();









// EcmaScript 2021 / ES12 / ES.NETX

//Variables: var, let, const
// Contenedor de información, caja para guardar un dato.


//VAR: Tienen un ambito global o funcional

/*
var nombre = 'Elias Sierra BACK';

function mostrarNombre(){
    var nombre = 'Pepito';
    var apellido = 'Sierra'
    console.log('Dentro:', nombre);
    console.log('Dentro', apellido);
}

mostrarNombre();
console.log('Fuera', nombre);
console.log('Fuera', apellido); // 01-variables.js:22 Uncaught ReferenceError: apellido is not defined

*/

// Variables con LET
// LET: su ambito es el bloque, scope
// Rinden mejor, no ocupan espacio en memoria  innecesarios

let pais = 'España'; //Variable global, es decir, se puede acceder desde cualquier lugar, está en la raiz

function mostrarPais() {
console.log(pais);
}

mostrarPais();

if (pais === 'España') {
    let = continente = 'Europa'; // Variable declarada dentro de un bloque
    console.log(continente);
}

/* ReferenceError: continente is not defined, no accesible fuera del bloque
   console.log('Fuera', continente);  
*/

//otro ejemplo

for (let contador = 0; contador < 5; contador++) {
    console.log('Dentro funciona',contador);
   }
// console.log('Fuera no funciona',contador);


/* ************************************* */
// CONST: es un tipo de variable, el cual su contenido no es variable

const edad = 18;
console.log(edad);

   edad = 25; // NO SE PUEDE MODIFICAR EL VALOR 
console.log(edad);
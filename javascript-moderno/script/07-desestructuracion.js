
// ! La "desestructuración" nos permite estraer datos de objetos, array y string
// ! y convertilos a varaibles esos datos 

// ! Extrae valores de arrays o propiedades de objetos y los asigna a variables, de forma concisa.
// ? Forma clasica

let frutas = ['manzana', 'pera', 'naranja', 'sandia'];

// Si quiero crear una variable por cada elemento del array, 

let manzana = frutas[0];
let pera    = frutas[1]; 

console.log('Forma tradiciona: ', manzana);

/////////////////////////////////////////////////////////
// * Desestructuración, forma moderna

// Se agregan las variables y se indica de que  objeto o variable vienen: frutas

// Desestructuración de array
let = [manzana, pera, naranja, sandia] = frutas;

console.log('Desestructuración de array:', manzana, sandia);
///////////////////////////////////////////////////////// 

// ? Desestructuración de objetos

let persona = {
    nombre: 'Elias',
    edad: 31,
    altura: 170,
    pais: 'Colombia'
}

let = { nombre, edad, altura, pais} = persona;

console.log('Desestructuración de objetos:', nombre, edad, pais);

// ? Desestructuración de String

let usuario = 'Elias Sierra Sierra 999999999 20/07/1994 Sincelejo';

//split(-) divide una cadena usando una cadena patrón que determina donde deberían ocurrir las divisiones
//  y devuelve un conjunto de nodos que contiene las cadenas resultantes.
let = [nombre, appelli1, apellido2, dni, fecha, ciudad] = usuario.split(' ');

console.log(apellido2);

//Ejemplo: Elias - Sierra - WEB - 999999999 - 20/07/1994 - Sincelejo'

// Utilidad: parámetros funciones 

function mostraUsuario({nombre, apellido = 'Desconocido', ciudad = 'Sinceljo'}) {
    console.log(mostraUsuario ({nombre:'Elias', ciudad:'Monteria'}));
}


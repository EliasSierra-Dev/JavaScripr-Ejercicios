

//! for...in → recorre claves
//! for...of → recorre valores
//! forEach → ejecuta una función por cada elemento//! 

let nombres = [
    'Elias',
    'Matteo',
    'Mathias',
    'Tatiana'
];

// For tradicional

for ( let i = 0; i < nombres.length; i++) {
    console.log('for tradicional',nombres[i]);
}


for ( base = 1; base <= 5; base++) {
    console.log(`\n📘Tabla del ${base}`);


for (let i = 1; i <= 10; i++){
    let result = base * i;
    
    console.log(`${base} X ${i}  = ${result}`);

}
}
// El OF recorre el contenido de mis indices y muestra el contenido

/* 🔁 for...of
    Recorre directamente los valores de una colección.
👉 Úsalo cuando necesitas trabajar con los elementos, no con las posiciones. */

for (let nombre of nombres) {
    console.log('for of: muestra cada elemento: ',{nombre});
    
}

/** 🔁 for...in
        Recorre las claves o propiedades de un objeto.
👉  Ideal para objetos. */

for (let indice in nombres) {
    console.log('for in, muestra el indice de cada elemento', {indice});
      
}

// Con For in, puedo reccorer JSON


// forEach

/**🔁 forEach

Método de los arrays que ejecuta una función una vez por cada elemento.
👉 Úsalo cuando solo quieres recorrer y ejecutar lógica, sin romper el ciclo. */

nombres.forEach( function (nombreActual, indice, arreglo){
    console.log('forEach',indice, nombreActual, arreglo );
})

// Forma corta 

nombres.forEach((nombreActual =>  console.log(nombreActual )));


// Iterables 

const miIterable = [Symbol.iterator];
console.log(miIterable);

// (LOS STRING Y LOS ARRAY SON ITERABLES), LOS OBJETOS NO LO SON



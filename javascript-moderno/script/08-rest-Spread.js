

// Spread: Sun función es expandir valores de un elemento [Array]

 // ! Qué es: Expande (desempaqueta) un iterable
// !  (arrays, strings, Sets, Maps en contextos adecuados) o un objeto en sus elementos/propiedades.


let heroes = ['Batman', 'Spiderman', 'Superman', 'Venon', 'Aquaman'];

// console.log(...heroes);


// Otro ejemplo

function mostrastrarHeroes (heroe1, heroe2){
  /*  console.log(`
        **** Mis dos heroes favoritos son ****
        -${heroe1}
        -${heroe2}
        Fin.
        `);
        */
}

mostrastrarHeroes(...heroes)


// otro ejemplo: rellenar este nuevo array con otro array

let superHeroes = [ 'flash','catwoman', ...heroes ];
// console.log(superHeroes);


// REST

// REPRESENTA UN NÚMERO INDEFINIDO DE PARÁMETROS USANDO UNA ARRAY


// ! Cuándo usar REST: Cuando no sabes cuántos parámetros llegan
// ! Para separar valores importantes y dejar el resto agrupado
//! Para código limpio y moderno Muchísimo en React, Node y JS moderno

function peliculas (pelicula1, pelicula2, ...restoDePeliculas){
    console.log(pelicula1);
    console.log( pelicula2);

    for (let pelicula  of restoDePeliculas) {
        console.log(pelicula);
        
    }

}

peliculas(  'El señor de lo anillos', 
            'Lagrimas de sol',
            'Batman',
            'Gran Torino',
            'Sin limites'
        
        );

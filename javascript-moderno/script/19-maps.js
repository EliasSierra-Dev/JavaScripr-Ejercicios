
const antiguosGadges = {
    siete: 'radiocaset',
    ocho: 'teléfono sobre mesa',
    nueve: 'compac disc'


}








const gadgets = new Map(Object.entries(antiguosGadges));


// Nos permite agregar elementos clave y valor, no permite claves repetidad

gadgets.set(1, 'Sansung')
       .set(1, 'Motorola') // No lo crea por que la clave ya existe
       .set(2, 'iphone')
       .set(3, 'tablet')
       .set(4, 'Motorola') // Si lo crea, no tiene en cuenta el valor 
       .set('cinco', 'tablet2')
       .set('seis', 'tablet'); // Si lo crea 


console.log(gadgets);

// Diferencia con los SET es que puedo acceder individualmnete a cada elemento que tenga en el MAP

console.log(gadgets.get(4));
console.log(gadgets.get('cinco'));

console.log(gadgets);
//? Objeto SETS: es una nueva extructura en la cual se puede almacenar valores únicos de cualquier tipo 
// Guarda el nombre en el mismo orden 
// No duplica datos 

// Crear set
let gadgets = new Set(['tablet', 'Movil', 'iphone']);

console.log(gadgets);

// Recorrer set
for (const items of gadgets) {

    console.log(items);
    
}

//sacar el tamaño
console.log(gadgets.size);

//Agregar elementos 
gadgets.add('nuevo producto');
gadgets.add('nuevo producto1');

// Eliminar elemento 
gadgets.delete('nuevo producto1')

//no permite duplicados, por mas que intebnte crear más de una ves el mismo elemento
gadgets.add('nuevo producto')
gadgets.add('nuevo producto')
gadgets.add('nuevo producto')
gadgets.add('nuevo producto')


// VAlidar si existe

console.log( gadgets.has('iphone'), gadgets.has('PRUEBA'));

// Limpiar todo los elementos

gadgets.clear();
console.log(gadgets);
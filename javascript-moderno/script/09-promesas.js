

// ! 🤔 ¿Qué es una Promesa?

//! Una Promesa es un objeto que representa un valor que estará disponible ahora, en el futuro… o nunca.

// ? 🧠 Estados de una Promesa

// ? 1: Una promesa siempre está en uno de estos estados:

// ? 2: pending → en proceso

// ? 3: fulfilled → resuelta con éxito


let productos = [
    {
        nombre: 'Ordenador Gaming',
        marca: 'Sansung',
        precio: 1200
    },
    {
        nombre: 'Tablet',
        marca: 'LG',
        precio: 4500
    },
    {
        nombre: 'Iphone 13 pro max',
        marca: 'iphone',
        precio: 6000
    }
];


function consultarProductos() {
    return new Promise((resolve, reject) => {
        console.log('Cargando productos');
        setTimeout(() => {
            resolve(productos)
            //reject (Error('Se ha presentado un error!!'))

        }, 1500)
    });

}

function comprarProductos() {
    return new Promise((resolve, reject) => {
        console.log('Haciendo la compra');
        setTimeout(() => {
            resolve( {
                nombre: 'Ordenador Gaming',
                cliente: 'Elias Sierra'
            });
            //reject(Error('Se ha presentado un error al realizar la compra'))
        }, 500);

    })
}

consultarProductos()
    .then(items => {
        console.log('Productos disponibles', items)
        return comprarProductos();
    })

    .then(venta => {
        console.log('productos comprados', venta);

     productos = productos.filter(( producto => {
        return producto.nombre !== venta.nombre
       })) 
    })

    .catch(error => console.log(error.message))
    .finally(( items) => {
        console.log('Promesa finalizada')
        console.log('Productos que quedan disponibles:', productos)
    }) ;

// ! Encadenado promesas
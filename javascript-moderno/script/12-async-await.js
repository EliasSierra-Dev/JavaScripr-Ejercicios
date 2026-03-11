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
        setTimeout(() => {
            resolve(productos)
            //reject (Error('Se ha presentado un error!!'))
        }, 3000)
    });
}

function consultarNombre() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Elias Sierra')
        }, 3000)
    });
}
//ALL
async function getMisProductos() {
    try {
        console.log('Cargando información');
        let informacion = await Promise.all([consultarProductos(), consultarNombre()])
        console.log(informacion[0], informacion[1]);

    } catch (error) {
        console.log(error.message);
    }
}

getMisProductos();
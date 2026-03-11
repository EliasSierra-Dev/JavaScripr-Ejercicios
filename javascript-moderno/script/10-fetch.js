
let caja = document.querySelector('#contenedor'); // busca el elemento que tenga id="contenedor" en el HTML
caja.innerHTML = 'Cargando...';

// Petición Ajax
fetch('https://jsonplaceholder.typicode.com/posts') // Hace una petición HTTP GET a esa URL
    .then(response => (response.json())) // Convertimos los datos que nos llegan a un JSON
    .then(items => {  // recogemos los datos (el JSON )
        console.log(items);
        caja.innerHTML = '';
        mostrar(caja, items)
    })
    .catch(error => {
        console.log('La petición ajax a fallado');
    });

// DOM

function mostrar(contenedor, elementos) {

    elementos.forEach(elemento => { // Recogemos los elementos del array de objetos
        let muestrame = `
        <article>
            <h2>${elemento.title}</h2>
            <p>${elemento.body}</p>
        </article>
        <hr/>
        `;
        contenedor.innerHTML += muestrame

    });
    return elementos;
}

let nuevoPost = JSON.stringify({ // Convierte un json a un json string
    title: 'Nuevopost de ELias',
    body: 'Contenido del post',
    userId: 54
});

fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: nuevoPost,
    headers: {
        'Content-Type': 'application/json; charset=UTF-8'
    }
})

    .then(respose => respose.json())
.then(datos => console.log(datos));
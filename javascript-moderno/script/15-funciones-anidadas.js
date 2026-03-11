
let nombre = 'Elias';

function mostrarNombre() {

    let apellido = 'Sierra';
    function mostrarApellidos() {

        let profesion = 'Ingeniero de sistemas';
        function mostrarProfesion() {
            return nombre + ' ' + apellido + ' ' + profesion;
        }
        return mostrarProfesion;
    }
    return mostrarApellidos;

}

console.log(mostrarNombre()()());
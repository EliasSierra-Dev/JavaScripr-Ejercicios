
function escalera(numero) {

    let resultado = '';

    for (let i = 1; i <= numero; i++) {

        let nivel = '';

        for (let j = 0; j < i; j++) {
            nivel += '[-]';
        }

        resultado += nivel + '\n';
    }

    return resultado;
}

console.log(escalera(4));
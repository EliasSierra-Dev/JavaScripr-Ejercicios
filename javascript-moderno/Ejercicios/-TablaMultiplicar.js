

function tablaMultiplicar(numero) {

    for (let i = 1; i <= 10; i++){
        let resultado = numero * i;
        console.log( `${numero} X ${i} = ${resultado}`);
    }
}

tablaMultiplicar(5);

// Solución del profesor

function multiplicar(numero){

    let resul = `# tabla del ${numero}`;

    for (let i = 1; i <= 10; i++){
        let multi = (i * numero);

        resul += ` ${i} x ${numero} = ${multi}` 
    }

    return resul;
}

console.log(multiplicar(3));

// Dados dos números, devolver cuantos números IMPARES hay entre ellos.

function impares(num1, num2) {

    let impar = 0;
    for (let i = num1; i < num2; i++) {

        if (i % 2 !== 0) {
            impar++;

        }
    }
    return impar;
}

console.log(impares(1, 100));


// Otra forma de realizar el ejercicio 


function numerosImpares(numero1, numero2) {

    let contador = 0;
    while (numero1 < numero2) {

        if (numero1 % 2 !== 0 )  contador++;  
        
        numero1++;      
    }
    return contador;
}

console.log( numerosImpares(1, 100));



// ¿Cuanto es el x por ciento de x número

function porcentaje(porcentaje, numero){
    
    let operacion = ( numero * (porcentaje / 100));
    let resultado = `El ${porcentaje} % de ${numero} es: ${operacion}`

    return resultado
}

console.log(porcentaje(10, 200));
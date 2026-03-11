

let array1 = [4,1,6,7];
let array2 = [4,5,3,7];

function recibirArray(array1, array2) {

    let nuevoArray =  array1.filter(datos => 
        array2.includes(datos)
    );

    return nuevoArray;
}

console.log(recibirArray(array1, array2));
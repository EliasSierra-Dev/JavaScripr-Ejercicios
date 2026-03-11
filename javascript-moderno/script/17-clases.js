//? Una clase es un molde para crear un objeto.

class Carro {

     #npuertas = 4; // # indicamos que el atributo es privado( Solo se puede utilizar dentro de la clase y metodos de la clase)

     // propiedad protected (_)
     // Puedo acceder a ella dentro de la clase y dentro de las clases que hereden de esta clase
     _nplazas = 5;




    // le podemos poner parámetrso por default
    //! constructor: Primer método que se ejecuta
    constructor(marca = 'Sin marca',
        modelo = 'Sin modelo',
        color = 'Sin color',
        velocidad = 0,
        yera = 2000
    ) {
        // Propiedades o atributos
        this.marca = marca;
        this.modelo = modelo;
        this.color = color;
        this.velocidad = velocidad;
        this.yera = yera;
    }

    // Métodos / acciones o funcionalidades del objeto

    subirVelocidad() { this.velocidad += 3; }

    disminuirVelocidad() { this.velocidad -= 1; }
    // Metodos set y get (setter y getters)

    //SET: asigna un valor a una propiedad de mi objeto
    //GET: Recoge o saca el valor  que tiene una propiedad de mi obj

   set  guardarMarca(marca){
        this.marca = marca;
    }

   get  devolverMarca(){
       return this.marca;
    }

    get numeroPuertas(){
        return this.#npuertas; //
    }

    get numeroPlazas(){
        return this._nplazas;
    }

    // Métodos estáticos
    // Se pueden llamar sin necesitdad de instanciar a la clase o sin necesidad de crear el objeto

    static saludar(nombre){
        return 'Hola ' + nombre;

    }
}

//! Crear Objeto 
let mi_coche = new Carro('Mazda', 'CX 30', 'rojo', 100, 2023);
mi_coche.subirVelocidad();
mi_coche.disminuirVelocidad();

mi_coche.guardarMarca = 'JEEP'
console.log(mi_coche.devolverMarca);

console.log(mi_coche.numeroPuertas);

console.log(mi_coche.numeroPlazas);

console.log(Carro.saludar('Elias'));
console.log(mi_coche.marca, mi_coche.modelo, mi_coche.velocidad + ' km/h');


class Quad extends Carro {


}

let mi_quad = new Quad("Suzuki", "LM", "Amarillo", 200, 70);
console.log(mi_quad);
mi_quad.disminuirVelocidad();
mi_quad.subirVelocidad();





























// Podemos imprimir nuestro objeto 
// console.log(mi_coche);
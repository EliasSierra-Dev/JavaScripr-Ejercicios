
//! Un objeto literal es una estructura clave–valor creada directamente con {},
// ! usada para representar entidades y agrupar datos relacionados.


//! 🤔 ¿Por qué se llaman objetos iterables?
//! Se llaman iterables porque son objetos que se pueden recorrer elemento por elemento, en orden, 
// usando mecanismos estándar de JavaScript como:

//! for...of
//! spread ...
//! destructuración
//! métodos internos que “consumen” iterables

const persona = {
  nombre: 'Elias',
  edad: 30,
  ciudad: 'Sincelejo'
};


//! Con métodos (funciones dentro del objeto)
const persona2 = {
  nombre: 'Elias',
  saludar() {
    return `Hola, soy ${this.nombre}`;
  }
};

persona.saludar();

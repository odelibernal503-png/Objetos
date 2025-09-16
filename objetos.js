//const nombre ="Fer";
//const edad = 20;
//const altura = 1.65;
 
//creacion de objetos con object literal
 const persona = {
   nombre: "Fer",
   edad: 20,
   altura: 1.65
 }
 console.log(persona);

//Acceder a las propiedades del objeto
//Acceder por punto
 console.log(persona.nombre);
//Acceder a las propiedades por corchetes
 console.log(persona["edad"]);

//Agregar más propiedades al objeto
 persona.imagen = "Imagen.png";
 persona.pais = "Mexicana";
 persona.profesion = "Psicologa";
 console.log(persona);

//Eliminar propiedades del objetos
 delete persona.edad;
 console.log(persona);

//Modificamos el valor de una propiedad o llave
 persona.nombre="Fernanda";
 console.log(persona);

//Asignado el valor de la propiedad del objeto a una variable
 const nom = persona.altura;
 console.log(nom);

//Destructuring
const {nombre, altura} = persona;
 console.log(nombre, altura);

const {edad} = persona;
 console.log(edad);

 const {nombre,edad}= persona;
 console.log(nombre);
 console.log(edad);


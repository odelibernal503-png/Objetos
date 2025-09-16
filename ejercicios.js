//Declara un objeto animal, 
// con las propiedades raza,
// tamaño y color muestra el objeto en consola y 
// luego imprime cada propiedad por separado. 

const animal = {
  raza: "Pitbull",
  tamaño: "Grande",
  color: "Café"
}

console.log(animal);


//Al objeto animal agrega una nueva propiedad
// (la que desees) imprímela en consola y luego elimina la propiedad raza.

animal.edad = "2 años";
console.log(animal.edad);
delete animal.raza;

//Crea un objeto usuario con las propiedades usuario, 
// email y rol, 
// usa destructuring para crear variables con esas propiedades y mostrarlas en consola. 

const usuario = {
  usuario: "mari",
  email: "mariafer@gmail.com",
  rol: "admin"
}

const {usuario: nombreUsuario, email, rol} = usuario;

console.log(nombreUsuario);
console.log(email);
console.log(rol);

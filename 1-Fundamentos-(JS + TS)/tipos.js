// Tipos: string, number, boolean, array, object, funciones

{
  // String
  let nombre = "Pepe";
  console.log(nombre);

  // number
  const numero = 100;
  console.log(numero);

  // boolean
  let activado = true;
  const inactivo = false;
  console.log(activado, inactivo);

  // array
  const frutas = ["Banana", "Plátano", "manzana"];
  console.log(frutas);
  // Acceder a un elemento del array
  console.log(frutas[2]);

  // OBJETO
  const persona = {
    nombre: "Pepe",
    age: 30,
    identidad: false,
  };
  console.log(persona);

  // funciones
  function saludar() {
    console.log("Hola mundo");
  }
  saludar();
}

{
  // Crea una variable con tu nombre
  // Crea un array con 3 comidas
  // Crea un objeto con nombre y edad

  const miNombre = "Serigne";
  console.log(miNombre);

  let comida = ["Arroz", "Lentejas", "Pizza"];
  console.log(comida[2]);

  const empresa = {
    nombre: "Gym Aesthetics",
    edad: 1,
  };
  console.log(empresa);
  console.log(empresa.nombre);
  console.log(empresa.edad);
}

// {BLOQUE 1 – JavaScript (1h)
// ⏱️ 0–15 min → Variables y tipos básicos

// 👉 Qué necesitas entender:

// let vs const
// Tipos: string, number, boolean, array, object
// let nombre = "Juan";
// const edad = 25;

// let activo = true;
// let lista = [1, 2, 3];
// let persona = { nombre: "Ana", edad: 30 };

// ✔️ Clave:

// Usa const por defecto
// Usa let solo si vas a cambiar el valor

// 🧠 Mini práctica:

// // Crea una variable con tu nombre
// // Crea un array con 3 comidas
// // Crea un objeto con nombre y edad
// ⏱️ 15–30 min → Funciones

// 👉 Tipos importantes:

// Función normal
// function saludar(nombre) {
//   return "Hola " + nombre;
// }
// Arrow function (MUY usada)
// const saludar = (nombre) => {
//   return "Hola " + nombre;
// };

// 👉 versión corta:

// const saludar = nombre => "Hola " + nombre;

// 🧠 Mini práctica:

// // Función que reciba un número y devuelva el doble
// // Función que reciba un nombre y diga "Hola X"
// ⏱️ 30–45 min → Arrays + métodos clave

// 👉 Este bloque es MUY importante (se usa siempre)

// map (transformar)
// const numeros = [1, 2, 3];

// const dobles = numeros.map(n => n * 2);
// // [2, 4, 6]
// filter (filtrar)
// const numeros = [1, 2, 3, 4];

// const pares = numeros.filter(n => n % 2 === 0);
// // [2, 4]
// find (encontrar uno)
// const usuarios = [{id: 1}, {id: 2}];

// const user = usuarios.find(u => u.id === 2);

// 🧠 Mini práctica:

// const precios = [10, 20, 30, 40];

// // 1. Crear array con precios con IVA (x1.21)
// // 2. Filtrar precios mayores a 25
// ⏱️ 45–60 min → Asincronía (básico pero clave)

// 👉 Concepto:
// JavaScript no espera → usa promesas

// Promesa
// const promesa = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("OK");
//   }, 1000);
// });
// async / await (forma moderna)
// const obtenerDatos = async () => {
//   const respuesta = await fetch("https://api.com/datos");
//   const data = await respuesta.json();
//   return data;
// };

// ✔️ Clave:

// await = espera resultado
// solo dentro de async

// 🧠 Mini práctica:

// // Crea una función async que devuelva un string después de 1 segundo
// 🧩 Mini reto final (muy importante)

// Intenta hacer esto:

// const usuarios = [
//   { nombre: "Ana", edad: 20 },
//   { nombre: "Luis", edad: 30 },
//   { nombre: "Marta", edad: 25 }
// ];

// // 1. Filtra mayores de 25
// // 2. Devuelve solo los nombres
// 🚀 Si te sobra tiempo (opcional)
// forEach
// destructuring:
// const { nombre } = persona;

// Si quieres, en el siguiente bloque hacemos:
// 👉 DOM + eventos (JavaScript en páginas web)

// O también puedo:
// 👉 corregirte los ejercicios que hagas ahora 👍}

// Practicas libre como if bucles for y de mas
{
  const usuarios = [
    { nombre: "Ana", edad: 20 },
    { nombre: "Luis", edad: 30 },
    { nombre: "Marta", edad: 25 },
  ];
  // 1. Filtra mayores de 25
  // 2. Devuelve solo los nombres

  // 1. Filtrar mayores de 25
  const mayoresDe25 = usuarios.filter((u) => u.edad > 25);

  // 2. Sacar solo los nombres
  const nombres = mayoresDe25.map((u) => u.nombre);

  console.log(nombres);
}

{
  // Tipos: string, number, boolean, array, object, funciones

  const user1 = ["Pape", 30, true];
  console.log(user1[(0, 1, 2)]);

  const user2 = {
    name: "Luisa",
    age: 30,
    identificación: false,
  };
  console.log(user2);
  // console.log(user2.name);
  // console.log(user2.age);
  // console.log(user2.identificación);
}

// filter y map
{
  // map:
  //  sirve para crear un nuevo array transformando los valores.

  // ARRAY
  const números = [1, 2, 3];
  const dobles = números.map((n) => n * 2);
  // recorre cada número
  // lo multiplica por 2
  // devuelve un nuevo array
  console.log(dobles);

  // OBJETOS
  const usuarios = [
    { nombre: "Pepe", edad: 18 },
    { nombre: "Paula", edad: 21 },
  ];

  const nombres = usuarios.map((u) => u.nombre);
  const edades = usuarios.map((u) => u.edad);
  // Extrae solo una propiedad
  console.log(nombres);
  console.log(edades);
}

{
  // filter
  // sirve para crear un nuevo array con solo los valores que cumplen una condición.

  const números = [1, 2, 3, 4, 5, 6];

  const pares = números.filter((n) => n % 2 === 0);
  // recorre cada número
  // si el número es par (resto 0 al dividir por 2)
  console.log(pares);

  // objetos
  const usuarios = [
    { nombre: "Marta", edad: 22 },
    { nombre: "Monica", edad: 31 },
    { nombre: "Maria", edad: 17 },
  ];

  const mayores = usuarios.filter((u) => u.edad >= 18);
  console.log(mayores);
}

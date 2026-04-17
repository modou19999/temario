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

  // map sobre array
  const números = [1, 2, 3, 4, 5, 6];
  const pares = números.map((p) => p * 2);
  console.log(`linea 42 map: ${pares}`);

  // filter sobre array
  const cuentas = [2, 4, 7, 9];
  const impares = cuentas.filter((c) => c % 2 === 1);
  console.log(`linea 45 filter: ${impares}`);

  // find sobre array
  const usuarios = [
    { id: 1, nombre: "Pepe", edad: 18 },
    { id: 2, nombre: "Paula", edad: 21 },
  ];
  const usuario = usuarios.find((u) => u.id === 2);
  console.log(`linea 48 find: ${usuario.nombre}`);

  // // // // // // // ASINCRONÍA

  // PROMESAS
  const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Datos cargados");
    }, 1000);
  });
  promesa.then((data) => console.log(data));

  // ASYNC AWAIT
  // await espera el resultado
  // async permite usar await
  const obtenerDatos = async () => {
    const respuesta = await fetch("https://api.com/datos");
    const datos = await respuesta.json();
    console.log(datos);
  };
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

{
  // filter y map juntos

  const usuarios = [
    "desde aquí",
    { nombre: "Ana", edad: 20 },
    { nombre: "Jordy", edad: 16 },
    { nombre: "Luna", edad: 17 },
    { nombre: "Carlota", edad: 25 },
  ];

  const resultado = usuarios.filter((u) => u.edad >= 18).map((u) => u.nombre);

  console.log(resultado);
}

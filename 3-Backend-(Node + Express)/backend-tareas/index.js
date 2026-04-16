/** @format */
// esto exporta el app para que pueda ser usado en
// otras archivos lo trae de app.js de express.
const app = require('./app');

// Define que puerto voy a correr mi servidor, en este caso el 1999
const PORT = 1999;

// Esta linea le dice arrancar el servidor y le dice a app empieza a escuchar peticiones.
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

{
  // poner y borrar para ir practicando el uso backend con frontend
  // esto exporta el app para que pueda ser usado en otras archivos lo trae de app.js de .
  // Define que puerto voy a correr mi servidor, en este caso el 1999
  // Esta linea le dice arrancar el servidor y le dice a app empieza a escuchar peticiones.
}

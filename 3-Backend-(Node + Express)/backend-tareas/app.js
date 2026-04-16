/** @format */

const express = require('express');
const app = express();

app.use(express.json()); // permite leer JSON

// rutas de la API
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

module.exports = app;

{
  // Este archivo es el punto de entrada de la aplicación.
  // Aquí se configura Express, se definen las rutas y
  // se exporta la aplicación para que pueda ser utilizada
  // por el servidor.

  const express = require('express');
  const app = express();

  app.use(express.json()); // permite leer JSON

  const userRoutes = require('./routes/users');
  app.use('./api/users', userRoutes);


  module.exports = app
}

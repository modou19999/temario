/** @format */

const express = require('express');
const app = express();

app.use(express.json()); // permite leer JSON

// rutas de la API
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

module.exports = app;

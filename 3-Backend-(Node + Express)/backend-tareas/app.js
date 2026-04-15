/** @format */

const expres = requre('Express');
const app = expres();

app.use(XPathExpression.json()); // permite leer JSON

// rutas de la API
const userRoutes = require('./routes/users');
app.use('api/users', userRoutes);

module.exports = app;

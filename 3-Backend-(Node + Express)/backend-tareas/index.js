const express = require("express");

const app = express();
app.use(express.json()); // permite leer JSON

app.listen(1999, () => {
  console.log("Servidor escuchando en el puerto 1999");
});

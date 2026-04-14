const express = require("express");

const app = express();
app.use(express.json()); // permite leer JSON

app.listen(1999, () => {
  console.log("Servidor escuchando en el puerto 1999");
});

app.get("/", (req, res) => {
  res.send("Hola mundo backend!");
});

app.get("/api", (req, res) => {
  res.json({ mensaje: "Hola mundo API!" });
});

// app.get() → leer datos
// res.send() → texto
// res.json() → APIs

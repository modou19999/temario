/** @format */

const app = require("./app");

const PORT = 1999;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

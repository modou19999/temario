Perfecto. Te lo voy a montar desde CERO absoluto, como si estuvieras creando tu primer backend real.

🔹 BLOQUE 3 – BACKEND (Node.js + Express + REST + CRUD)
⏱️ 1h – 1h 30min
🎯 Objetivo: crear una API funcional de tareas

🧰 1. QUÉ INSTALAR (IMPRESCINDIBLE)
✔️ 1. Node.js
👉 Descarga e instala:

https://nodejs.org

Comprueba instalación:
node -vnpm -v

✔️ 2. Editor de código

VS Code: https://code.visualstudio.com

✔️ 3. (Opcional pero recomendado)

Postman o Thunder Client (para probar APIs)

📁 2. CREAR PROYECTO DESDE CERO
👉 Paso 1: crear carpeta
mkdir backend-tareascd backend-tareas

👉 Paso 2: inicializar proyecto Node
npm init -y
Esto crea:
backend-tareas/ └── package.json

👉 Paso 3: instalar Express
npm install express

📄 3. CREAR ARCHIVOS
Dentro del proyecto crea:
backend-tareas/ ├── index.js 👈 archivo principal ├── package.json └── node_modules/

🚀 4. PRIMER SERVIDOR (DESDE CERO)
📌 index.js
const express = require("express");const app = express();app.use(express.json()); // permite leer JSONapp.listen(3000, () => { console.log("Servidor corriendo en http://localhost:3000");});

▶️ Ejecutar servidor
node index.js

🌐 5. PRIMERA RUTA (API)
Añade en index.js:
app.get("/", (req, res) => { res.send("API funcionando 🚀");});

Prueba en navegador:
http://localhost:3000

📦 6. CRUD COMPLETO (API DE TAREAS)
🧠 Base de datos falsa (array en memoria)
let tareas = [];

📖 7. READ (GET)
app.get("/tareas", (req, res) => { res.json(tareas);});

➕ 8. CREATE (POST)
app.post("/tareas", (req, res) => { const tarea = req.body.tarea; tareas.push(tarea); res.json({ mensaje: "Tarea creada", tareas });});

❌ 9. DELETE (BORRAR)
app.delete("/tareas/:id", (req, res) => { const id = req.params.id; tareas.splice(id, 1); res.json({ mensaje: "Tarea eliminada", tareas });});

🔁 10. ARCHIVO COMPLETO FINAL (TODO JUNTO)
📌 index.js
const express = require("express");const app = express();app.use(express.json());// "base de datos"let tareas = [];// HOMEapp.get("/", (req, res) => { res.send("API de tareas 🚀");});// READapp.get("/tareas", (req, res) => { res.json(tareas);});// CREATEapp.post("/tareas", (req, res) => { const tarea = req.body.tarea; tareas.push(tarea); res.json(tareas);});// DELETEapp.delete("/tareas/:id", (req, res) => { tareas.splice(req.params.id, 1); res.json(tareas);});// servidorapp.listen(3000, () => { console.log("Servidor en http://localhost:3000");});

🧪 11. PROBAR LA API
👉 GET
GET http://localhost:3000/tareas
👉 POST
POST http://localhost:3000/tareasBody:{ "tarea": "Estudiar Node"}
👉 DELETE
DELETE http://localhost:3000/tareas/0

🔥 12. EXPLICACIÓN SIMPLE
✔️ Node.js = servidor JS
✔️ Express = framework para APIs
✔️ GET = leer
✔️ POST = crear
✔️ DELETE = borrar
✔️ Array = base de datos simulada

🚀 SIGUIENTE NIVEL (IMPORTANTE)
Cuando esto lo entiendas, el siguiente paso REAL es:
🔹 Base de datos real

MongoDB

PostgreSQL

🔹 Autenticación

JWT login

🔹 Deploy

Render / Vercel

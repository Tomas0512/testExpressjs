import express from "express";
import router from "./routes/estudiantes.routes.js";

// Creamos la aplicación Express
const app = express();

// Middleware para parsear el body de las peticiones como JSON
app.use(express.json());

// Definimos el puerto donde correrá el servidor
const PORT = 3000;

// Montamos las rutas de estudiantes en /api/estudiantes
app.use("/api/estudiantes", router);

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Endpoints disponibles:`);
  console.log(`  GET    http://localhost:${PORT}/api/estudiantes`);
  console.log(`  POST   http://localhost:${PORT}/api/estudiantes`);
  console.log(`  GET    http://localhost:${PORT}/api/estudiantes/buscar/:nombre`);
  console.log(`  GET    http://localhost:${PORT}/api/estudiantes/aprobados`);
  console.log(`  GET    http://localhost:${PORT}/api/estudiantes/promedio`);
});

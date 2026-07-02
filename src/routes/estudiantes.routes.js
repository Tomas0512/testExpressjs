import { Router } from "express";
import {
  listarEstudiantes,
  crearEstudiante,
  buscarEstudiante,
  listarAprobados,
  obtenerPromedio
} from "../controllers/estudiantes.controller.js";

// Creamos una instancia del Router de Express
const router = Router();

// Ruta raíz: GET /api/estudiantes - Listar todos los estudiantes
router.get("/", listarEstudiantes);

// Ruta: POST /api/estudiantes - Agregar un nuevo estudiante
router.post("/", crearEstudiante);

// Ruta: GET /api/estudiantes/buscar/:nombre - Buscar por nombre
router.get("/buscar/:nombre", buscarEstudiante);

// Ruta: GET /api/estudiantes/aprobados - Filtrar estudiantes aprobados
router.get("/aprobados", listarAprobados);

// Ruta: GET /api/estudiantes/promedio - Calcular promedio general
router.get("/promedio", obtenerPromedio);

export default router;

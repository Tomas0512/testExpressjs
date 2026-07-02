// Importamos las funciones del servicio y los datos
import estudiantes from "../data/estudiantes.js";
import {
  obtenerTodos,
  agregarEstudiante,
  buscarPorNombre,
  filtrarAprobados,
  calcularPromedioGeneral
} from "../services/estudiantes.service.js";

// Controlador para listar todos los estudiantes
export const listarEstudiantes = (req, res) => {
  const estudiantes = obtenerTodos();
  res.json({
    cantidad: estudiantes.length,
    estudiantes
  });
};

// Controlador para agregar un nuevo estudiante
// Los datos se reciben en el body de la petición (JSON)
export const crearEstudiante = (req, res) => {
  const { nombre, nota } = req.body;

  // Validamos que ambos campos estén presentes
  if (!nombre || nota === undefined) {
    return res.status(400).json({
      error: "Los campos 'nombre' y 'nota' son obligatorios"
    });
  }

  // Validamos que la nota sea un número entre 0 y 5
  if (typeof nota !== "number" || nota < 0 || nota > 5) {
    return res.status(400).json({
      error: "La nota debe ser un número entre 0 y 5"
    });
  }

  const nuevoEstudiante = agregarEstudiante(nombre, nota);
  res.status(201).json({
    mensaje: "Estudiante agregado exitosamente",
    estudiante: nuevoEstudiante
  });
};

// Controlador para buscar un estudiante por nombre (parámetro de ruta)
export const buscarEstudiante = (req, res) => {
  const { nombre } = req.params;

  const estudiante = buscarPorNombre(nombre);

  if (!estudiante) {
    return res.status(404).json({
      error: `No se encontró un estudiante con el nombre "${nombre}"`
    });
  }

  res.json({ estudiante });
};

// Controlador para obtener la lista de estudiantes aprobados
export const listarAprobados = (req, res) => {
  const aprobados = filtrarAprobados();
  res.json({
    cantidad: aprobados.length,
    estudiantes: aprobados,
    mensaje: `Hay ${aprobados.length} estudiantes aprobados`
  });
};

// Controlador para obtener el promedio general de notas
export const obtenerPromedio = (req, res) => {
  const promedio = calcularPromedioGeneral();
  res.json({
    promedio: Math.round(promedio * 100) / 100, // Redondeamos a 2 decimales
    cantidadEstudiantes: estudiantes.length
  });
};

// Importamos el array de estudiantes
import estudiantes from "../data/estudiantes.js";

// Variable para llevar el control del próximo ID disponible
let nextId = estudiantes.length + 1;

// Obtener todos los estudiantes formateados con map
// map transforma cada elemento del array en un nuevo formato
export const obtenerTodos = () => {
  return estudiantes.map((est, index) => ({
    ...est,
    posicion: index + 1
  }));
};

// Agregar un nuevo estudiante al array usando push
// push agrega un nuevo elemento al final del array
export const agregarEstudiante = (nombre, nota) => {
  const nuevoEstudiante = {
    id: nextId++,
    nombre,
    nota
  };
  estudiantes.push(nuevoEstudiante);
  return nuevoEstudiante;
};

// Buscar un estudiante por nombre usando find
// find devuelve el primer elemento que cumple la condición
export const buscarPorNombre = (nombreBuscado) => {
  const nombreLower = nombreBuscado.toLowerCase();
  // find busca el primer estudiante cuyo nombre coincida (ignorando mayúsculas)
  return estudiantes.find(
    (est) => est.nombre.toLowerCase().includes(nombreLower)
  );
};

// Filtrar estudiantes aprobados (nota >= 3.0) usando filter
// filter crea un nuevo array con los elementos que cumplen la condición
export const filtrarAprobados = () => {
  // Se considera aprobado si la nota es mayor o igual a 3.0
  return estudiantes.filter((est) => est.nota >= 3.0);
};

// Calcular el promedio general de notas usando reduce
// reduce acumula los valores recorriendo el array hasta obtener un solo resultado
export const calcularPromedioGeneral = () => {
  if (estudiantes.length === 0) return 0;

  // reduce suma todas las notas empezando desde 0
  const sumaNotas = estudiantes.reduce((acumulador, est) => {
    return acumulador + est.nota;
  }, 0);

  // Dividimos la suma total entre la cantidad de estudiantes
  return sumaNotas / estudiantes.length;
};

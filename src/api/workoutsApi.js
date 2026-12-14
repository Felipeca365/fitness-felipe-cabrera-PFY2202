import { API_BASE_URL } from '../config';

// Función genérica para consumir la API REST y normalizar los errores HTTP
async function request(path) {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar ${path}`);
  }
  return response.json();
}

// GET /api/workouts -> lista de entrenamientos (título, duración, categoría)
export function fetchWorkouts() {
  return request('/api/workouts');
}

// GET /api/workouts/:id -> información básica de un entrenamiento
export function fetchWorkoutById(id) {
  return request(`/api/workouts/${id}`);
}

// Datos de ejemplo que usa el backend simulado (REST y GraphQL)
export const workouts = [
  { id: 1, title: 'Cardio matutino', duration: 30, category: 'cardio' },
  { id: 2, title: 'Fuerza tren superior', duration: 45, category: 'fuerza' },
  { id: 3, title: 'HIIT express', duration: 20, category: 'hiit' },
  { id: 4, title: 'Yoga y movilidad', duration: 40, category: 'flexibilidad' },
  { id: 5, title: 'Fuerza tren inferior', duration: 50, category: 'fuerza' },
  { id: 6, title: 'Ruta en bicicleta', duration: 65, category: 'cardio' }
];

export const workoutDetails = {
  1: { caloriesBurned: 260, exercises: [{ name: 'Trote suave', sets: 1, reps: 1 }, { name: 'Saltos de cuerda', sets: 3, reps: 50 }] },
  2: { caloriesBurned: 320, exercises: [{ name: 'Press de banca', sets: 4, reps: 10 }, { name: 'Dominadas', sets: 3, reps: 8 }, { name: 'Fondos', sets: 3, reps: 12 }] },
  3: { caloriesBurned: 280, exercises: [{ name: 'Burpees', sets: 4, reps: 15 }, { name: 'Sentadillas con salto', sets: 4, reps: 20 }] },
  4: { caloriesBurned: 150, exercises: [{ name: 'Saludo al sol', sets: 5, reps: 1 }, { name: 'Postura del guerrero', sets: 3, reps: 2 }] },
  5: { caloriesBurned: 380, exercises: [{ name: 'Sentadilla', sets: 4, reps: 10 }, { name: 'Peso muerto', sets: 4, reps: 8 }] }
};

// El entrenamiento 6 no tiene detalle en GraphQL: sirve para probar el manejo de errores
export const WORKOUT_WITH_DETAIL_ERROR = '6';

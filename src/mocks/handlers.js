import { graphql, http, HttpResponse } from 'msw';
import { API_BASE_URL, GRAPHQL_URL } from '../config';
import { WORKOUT_WITH_DETAIL_ERROR, workoutDetails, workouts } from './data';

const backend = graphql.link(GRAPHQL_URL);

export const handlers = [
  // API REST mock: lista de entrenamientos
  http.get(`${API_BASE_URL}/api/workouts`, () => HttpResponse.json(workouts)),

  // API REST mock: un entrenamiento por id
  http.get(`${API_BASE_URL}/api/workouts/:id`, ({ params }) => {
    const workout = workouts.find((item) => item.id === Number(params.id));
    if (!workout) {
      return HttpResponse.json({ message: 'No encontrado' }, { status: 404 });
    }
    return HttpResponse.json(workout);
  }),

  // API GraphQL mock: ejercicios, repeticiones y calorías
  backend.query('GetWorkoutDetails', ({ variables }) => {
    const details = workoutDetails[variables.id];
    if (variables.id === WORKOUT_WITH_DETAIL_ERROR || !details) {
      return HttpResponse.json({ errors: [{ message: 'Detalle no disponible' }] });
    }
    return HttpResponse.json({ data: { workoutDetails: { id: variables.id, ...details } } });
  })
];

import { http, HttpResponse } from 'msw';
import { API_BASE_URL } from '../config';
import { server } from '../mocks/server';
import { fetchWorkoutById, fetchWorkouts } from './workoutsApi';

describe('workoutsApi (REST)', () => {
  test('fetchWorkouts retorna la lista completa', async () => {
    const data = await fetchWorkouts();
    expect(data).toHaveLength(6);
    expect(data[0]).toEqual(expect.objectContaining({ title: 'Cardio matutino', category: 'cardio' }));
  });

  test('fetchWorkoutById retorna un entrenamiento', async () => {
    const data = await fetchWorkoutById(2);
    expect(data.title).toBe('Fuerza tren superior');
  });

  test('fetchWorkoutById lanza error cuando no existe (404)', async () => {
    await expect(fetchWorkoutById(999)).rejects.toThrow('Error 404');
  });

  test('fetchWorkouts lanza error cuando el servidor falla (500)', async () => {
    server.use(http.get(`${API_BASE_URL}/api/workouts`, () => new HttpResponse(null, { status: 500 })));
    await expect(fetchWorkouts()).rejects.toThrow('Error 500');
  });
});

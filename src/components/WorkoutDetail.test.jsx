import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay, graphql, HttpResponse } from 'msw';
import { Route, Routes } from 'react-router-dom';
import { GRAPHQL_URL } from '../config';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testUtils';
import WorkoutDetail from './WorkoutDetail';

function renderDetail(id, props = {}) {
  const onToggle = props.onToggle ?? jest.fn();
  const view = renderWithProviders(
    <Routes>
      <Route path="/workouts/:id" element={<WorkoutDetail completed={props.completed ?? []} onToggle={onToggle} />} />
    </Routes>,
    { route: `/workouts/${id}` }
  );
  return { onToggle, unmount: view.unmount };
}

describe('WorkoutDetail', () => {
  test('combina la API REST (datos básicos) con GraphQL (ejercicios y calorías)', async () => {
    renderDetail(2);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamiento...');

    expect(await screen.findByRole('heading', { name: 'Fuerza tren superior' })).toBeInTheDocument();
    expect(await screen.findByText(/320 kcal/)).toBeInTheDocument();
    expect(screen.getByText('Press de banca: 4 series x 10 repeticiones')).toBeInTheDocument();
    expect(screen.getByText('Dominadas: 3 series x 8 repeticiones')).toBeInTheDocument();
  });

  test('muestra el estado de carga del detalle GraphQL', async () => {
    // Se retrasa la respuesta GraphQL para poder observar el estado intermedio
    server.use(
      graphql.link(GRAPHQL_URL).query('GetWorkoutDetails', async () => {
        await delay(150);
        return HttpResponse.json({
          data: { workoutDetails: { id: '1', caloriesBurned: 100, exercises: [] } }
        });
      })
    );
    renderDetail(1);
    expect(await screen.findByText('Cargando detalle...')).toBeInTheDocument();
    expect(await screen.findByTestId('workout-details')).toBeInTheDocument();
    expect(screen.queryByText('Cargando detalle...')).not.toBeInTheDocument();
  });

  test('muestra un error cuando GraphQL no puede entregar el detalle', async () => {
    renderDetail(6);
    expect(await screen.findByRole('heading', { name: 'Ruta en bicicleta' })).toBeInTheDocument();
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el detalle del entrenamiento');
    expect(screen.queryByTestId('workout-details')).not.toBeInTheDocument();
  });

  test('muestra un mensaje cuando el entrenamiento no existe en la API REST', async () => {
    renderDetail(999);
    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado');
    expect(screen.getByRole('link', { name: /volver a la lista/i })).toHaveAttribute('href', '/');
  });

  test('permite marcar el entrenamiento como completado', async () => {
    const { onToggle } = renderDetail(1);
    await userEvent.click(await screen.findByRole('button', { name: 'Marcar completado' }));
    expect(onToggle).toHaveBeenCalledWith(1);
  });

  test('muestra el botón como completado si ya estaba registrado', async () => {
    renderDetail(1, { completed: [1] });
    expect(await screen.findByRole('button', { name: 'Completado ✓' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('no actualiza el estado si se desmonta antes de que responda la API', async () => {
    const { unmount } = renderDetail(1);
    unmount();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByRole('heading', { name: 'Cardio matutino' })).not.toBeInTheDocument();
  });

  test('no actualiza el estado por error si se desmonta antes de que responda la API', async () => {
    const { unmount } = renderDetail(999);
    unmount();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { API_BASE_URL } from '../config';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testUtils';
import WorkoutList from './WorkoutList';

describe('WorkoutList', () => {
  test('muestra el mensaje de carga y luego los entrenamientos de la API REST', async () => {
    renderWithProviders(<WorkoutList completed={[]} onToggle={() => {}} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...');

    const cards = await screen.findAllByTestId('workout-card');
    expect(cards).toHaveLength(6);
    expect(screen.getByText('Cardio matutino')).toBeInTheDocument();
  });

  test('muestra un mensaje de error cuando la API REST falla', async () => {
    server.use(http.get(`${API_BASE_URL}/api/workouts`, () => new HttpResponse(null, { status: 500 })));
    renderWithProviders(<WorkoutList completed={[]} onToggle={() => {}} />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Error al obtener los entrenamientos');
    expect(screen.queryByTestId('workout-card')).not.toBeInTheDocument();
  });

  test('filtra los entrenamientos por categoría', async () => {
    renderWithProviders(<WorkoutList completed={[]} onToggle={() => {}} />);
    await screen.findAllByTestId('workout-card');

    await userEvent.selectOptions(screen.getByTestId('category-filter'), 'fuerza');
    const cards = screen.getAllByTestId('workout-card');
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByText('Fuerza tren superior')).toBeInTheDocument();
  });

  test('avisa cuando no hay entrenamientos en la categoría elegida', async () => {
    server.use(http.get(`${API_BASE_URL}/api/workouts`, () => HttpResponse.json([
      { id: 1, title: 'Solo cardio', duration: 30, category: 'cardio' }
    ])));
    renderWithProviders(<WorkoutList completed={[]} onToggle={() => {}} />);
    await screen.findByText('Solo cardio');

    await userEvent.selectOptions(screen.getByTestId('category-filter'), 'hiit');
    expect(screen.getByText('No hay entrenamientos en esta categoría.')).toBeInTheDocument();
  });

  test('refleja los completados recibidos y notifica al marcar uno', async () => {
    const onToggle = jest.fn();
    renderWithProviders(<WorkoutList completed={[1]} onToggle={onToggle} />);
    await screen.findAllByTestId('workout-card');

    expect(screen.getByTestId('progress-summary')).toHaveTextContent('Completados: 1 de 6');
    await userEvent.click(screen.getByRole('button', { name: /completar hiit express/i }));
    expect(onToggle).toHaveBeenCalledWith(3);
  });

  test('no actualiza el estado si el componente se desmonta antes de responder', async () => {
    const { unmount } = renderWithProviders(<WorkoutList completed={[]} onToggle={() => {}} />);
    unmount();
    // Si hubiera actualización tras desmontar, React lanzaría un warning y la prueba fallaría
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByTestId('workout-card')).not.toBeInTheDocument();
  });

  test('no actualiza el estado por error si el componente se desmonta', async () => {
    server.use(http.get(`${API_BASE_URL}/api/workouts`, () => new HttpResponse(null, { status: 500 })));
    const { unmount } = renderWithProviders(<WorkoutList completed={[]} onToggle={() => {}} />);
    unmount();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { STORAGE_KEY } from './hooks/useCompletedWorkouts';
import { renderWithProviders } from './testUtils';

describe('App', () => {
  test('muestra el encabezado y la lista de entrenamientos en la ruta principal', async () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('heading', { name: 'FitTrack', level: 1 })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });

  test('flujo completo: abre el detalle de un entrenamiento y vuelve a la lista', async () => {
    renderWithProviders(<App />);
    await userEvent.click(await screen.findByRole('link', { name: /ver detalle de hiit express/i }));

    expect(await screen.findByRole('heading', { name: 'HIIT express' })).toBeInTheDocument();
    expect(await screen.findByText(/280 kcal/)).toBeInTheDocument();
    expect(screen.getByText('Burpees: 4 series x 15 repeticiones')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: /volver a la lista/i }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });

  test('registra un entrenamiento completado, actualiza el resumen y lo guarda', async () => {
    renderWithProviders(<App />);
    await userEvent.click(await screen.findByRole('button', { name: /completar cardio matutino/i }));

    expect(screen.getByTestId('progress-summary')).toHaveTextContent('Completados: 1 de 6');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual([1]);
  });

  test('muestra la página 404 en una ruta desconocida', () => {
    renderWithProviders(<App />, { route: '/no-existe' });
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ir al inicio/i })).toHaveAttribute('href', '/');
  });
});

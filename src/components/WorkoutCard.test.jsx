import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { routerFuture } from '../config';
import WorkoutCard from './WorkoutCard';

const workout = { id: 4, title: 'Yoga y movilidad', duration: 40, category: 'flexibilidad' };

function setup(isCompleted = false) {
  const onToggle = jest.fn();
  render(
    <MemoryRouter future={routerFuture}>
      <ul>
        <WorkoutCard workout={workout} isCompleted={isCompleted} onToggle={onToggle} />
      </ul>
    </MemoryRouter>
  );
  return { onToggle };
}

describe('WorkoutCard', () => {
  test('muestra título, categoría, duración y enlace al detalle', () => {
    setup();
    expect(screen.getByRole('heading', { name: 'Yoga y movilidad' })).toBeInTheDocument();
    expect(screen.getByText('Flexibilidad')).toBeInTheDocument();
    expect(screen.getByText('40 min')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver detalle de yoga y movilidad/i })).toHaveAttribute('href', '/workouts/4');
  });

  test('permite marcar el entrenamiento como completado', async () => {
    const { onToggle } = setup(false);
    await userEvent.click(screen.getByRole('button', { name: /completar yoga y movilidad/i }));
    expect(onToggle).toHaveBeenCalledWith(4);
  });

  test('muestra el estado completado cuando corresponde', () => {
    setup(true);
    expect(screen.getByRole('button', { name: /desmarcar yoga y movilidad/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Completado ✓')).toBeInTheDocument();
  });
});

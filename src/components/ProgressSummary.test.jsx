import { render, screen } from '@testing-library/react';
import ProgressSummary from './ProgressSummary';

const workouts = [
  { id: 1, duration: 30 },
  { id: 2, duration: 45 },
  { id: 3, duration: 20 }
];

describe('ProgressSummary', () => {
  test('muestra cero cuando no hay entrenamientos completados', () => {
    render(<ProgressSummary workouts={workouts} completed={[]} />);
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('Completados: 0 de 3');
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('0 min');
  });

  test('suma el tiempo de los entrenamientos completados', () => {
    render(<ProgressSummary workouts={workouts} completed={[1, 2]} />);
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('Completados: 2 de 3');
    expect(screen.getByTestId('progress-summary')).toHaveTextContent('1 h 15 min');
  });
});

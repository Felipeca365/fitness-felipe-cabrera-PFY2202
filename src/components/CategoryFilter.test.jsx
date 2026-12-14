import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategoryFilter from './CategoryFilter';

describe('CategoryFilter', () => {
  test('muestra todas las categorías disponibles', () => {
    render(<CategoryFilter value="todas" onChange={() => {}} />);
    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['Todas', 'Cardio', 'Fuerza', 'HIIT', 'Flexibilidad']);
  });

  test('avisa la categoría elegida por el usuario', async () => {
    const onChange = jest.fn();
    render(<CategoryFilter value="todas" onChange={onChange} />);
    await userEvent.selectOptions(screen.getByLabelText(/filtrar por categoría/i), 'fuerza');
    expect(onChange).toHaveBeenCalledWith('fuerza');
  });
});

import { categoryLabel, formatDuration } from './format';

describe('format utils', () => {
  test('categoryLabel devuelve el nombre legible de la categoría', () => {
    expect(categoryLabel('hiit')).toBe('HIIT');
    expect(categoryLabel('fuerza')).toBe('Fuerza');
  });

  test('categoryLabel devuelve la misma categoría si no existe', () => {
    expect(categoryLabel('natacion')).toBe('natacion');
  });

  test('formatDuration muestra minutos cuando dura menos de una hora', () => {
    expect(formatDuration(30)).toBe('30 min');
    expect(formatDuration(0)).toBe('0 min');
  });

  test('formatDuration muestra horas y minutos desde los 60 minutos', () => {
    expect(formatDuration(60)).toBe('1 h 00 min');
    expect(formatDuration(65)).toBe('1 h 05 min');
  });
});

import { act, renderHook } from '@testing-library/react';
import { STORAGE_KEY, useCompletedWorkouts } from './useCompletedWorkouts';

describe('useCompletedWorkouts', () => {
  test('inicia vacío cuando no hay datos guardados', () => {
    const { result } = renderHook(() => useCompletedWorkouts());
    expect(result.current.completed).toEqual([]);
  });

  test('carga los entrenamientos guardados en localStorage', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([1, 2]));
    const { result } = renderHook(() => useCompletedWorkouts());
    expect(result.current.completed).toEqual([1, 2]);
  });

  test('ignora datos corruptos o con formato incorrecto', () => {
    localStorage.setItem(STORAGE_KEY, '{no-es-json');
    const corrupt = renderHook(() => useCompletedWorkouts());
    expect(corrupt.result.current.completed).toEqual([]);

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ a: 1 }));
    const wrongShape = renderHook(() => useCompletedWorkouts());
    expect(wrongShape.result.current.completed).toEqual([]);
  });

  test('toggle agrega y quita un entrenamiento y persiste el cambio', () => {
    const { result } = renderHook(() => useCompletedWorkouts());

    act(() => result.current.toggle(3));
    expect(result.current.completed).toEqual([3]);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual([3]);

    act(() => result.current.toggle(3));
    expect(result.current.completed).toEqual([]);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual([]);
  });
});

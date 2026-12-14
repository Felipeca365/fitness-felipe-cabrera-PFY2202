import '@testing-library/jest-dom';
import { server } from './mocks/server';

// Ciclo de vida del servidor MSW para todas las pruebas
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
});
afterAll(() => server.close());

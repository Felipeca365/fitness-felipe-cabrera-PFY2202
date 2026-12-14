// URL base del backend simulado (MSW intercepta todas las peticiones a este host)
export const API_BASE_URL = 'https://api.fitness.mock';
export const GRAPHQL_URL = `${API_BASE_URL}/graphql`;

// Opt-in a los cambios de React Router v7 (evita warnings en consola)
export const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

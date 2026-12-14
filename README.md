# FitTrack - Seguimiento de entrenamientos

Aplicación React para registrar y seguir planes de ejercicio. Proyecto de la **Semana 8** de
Desarrollo Frontend II (PFY2202) - "Desarrollando componentes frontend con calidad en el código".

## Qué hace la aplicación

- **API REST mock** (`GET /api/workouts`, `GET /api/workouts/:id`): lista de entrenamientos con título, duración y categoría (cardio, fuerza, HIIT, flexibilidad).
- **API GraphQL mock** (`query GetWorkoutDetails`): ejercicios, series, repeticiones y calorías quemadas de cada entrenamiento.
- **Interfaz**: lista con filtro por categoría, vista de detalle por entrenamiento y registro de entrenamientos completados (se guarda en `localStorage`) con resumen de progreso.
- Ambas APIs son simuladas con **MSW** (Mock Service Worker): en el navegador mediante service worker y en las pruebas mediante `msw/node`.

## Tecnologías

React 18, Vite, React Router 6, Apollo Client (GraphQL), MSW 2, Jest 29, React Testing Library, Cypress 13, ESLint 8.

## Requisitos

Node.js 18 o superior (probado con Node 20, 22 y 24).

## Instalación y ejecución

```bash
npm install
npm run dev        # http://localhost:3000
```

## Pruebas unitarias (Jest + RTL + MSW)

```bash
npm test                 # ejecuta las pruebas
npm run test:coverage    # ejecuta con reporte de cobertura (exige mínimo 70%)
```

Resultado actual: 9 suites, 38 pruebas, cobertura de 100% en sentencias, funciones y líneas
(umbral configurado en `package.json` -> `jest.coverageThreshold`: 70%). El reporte HTML queda en `coverage/lcov-report/index.html`.

Se excluyen del cálculo solo archivos que no son lógica de la app: `src/main.jsx` (punto de entrada),
`src/mocks/browser.js` (registro del service worker), `src/setupTests.js`, `src/testUtils.jsx` y `src/styleMock.js`.

## Linting (ESLint)

```bash
npm run lint        # revisa el código
npm run lint:fix    # corrige lo que se pueda automáticamente
```

La configuración está en `package.json` -> `eslintConfig` (reglas recomendadas de ESLint, React, React Hooks y accesibilidad,
más reglas propias como `semi`, `quotes`, `eqeqeq`, `no-console` y `capitalized-comments`).

## Pruebas E2E (Cypress)

Terminal 1: `npm run dev`
Terminal 2:

```bash
npm run cy:open     # modo interactivo
npm run cy:run      # modo consola (headless)
```

Archivo: `cypress/e2e/fitness.cy.js` - 5 pruebas E2E:

1. Lista de entrenamientos desde la API REST.
2. Filtro por categoría.
3. Detalle con ejercicios y calorías desde GraphQL, y regreso a la lista.
4. Registrar entrenamientos completados y conservar el progreso al recargar.
5. Manejo de error cuando GraphQL no entrega el detalle.

## Estructura

```
src/
  api/          cliente REST, cliente Apollo y query GraphQL
  components/   WorkoutList, WorkoutCard, WorkoutDetail, CategoryFilter, ProgressSummary, NotFound
  hooks/        useCompletedWorkouts
  mocks/        datos, handlers MSW (REST + GraphQL), worker (navegador) y server (Jest)
  utils/        funciones de formato
cypress/e2e/    pruebas E2E
```

## Autor

Felipe Cabrera - Desarrollo Frontend II (PFY2202) - DUOC UC

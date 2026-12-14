describe('FitTrack - Pruebas E2E con MSW', () => {
  beforeEach(() => {
    // Cada prueba parte desde un estado limpio y conocido
    cy.clearLocalStorage();
    cy.visit('/');
  });

  it('E2E 1: muestra el encabezado y lista los entrenamientos desde la API REST', () => {
    cy.contains('h1', 'FitTrack').should('be.visible');
    cy.contains('h2', 'Entrenamientos disponibles').should('be.visible');
    cy.get('[data-testid="workout-card"]').should('have.length', 6);
    cy.contains('Cardio matutino').should('be.visible');
    cy.contains('Ruta en bicicleta').should('be.visible');
  });

  it('E2E 2: filtra los entrenamientos por categoría', () => {
    cy.get('[data-testid="workout-card"]').should('have.length', 6);

    cy.get('[data-testid="category-filter"]').select('Fuerza');
    cy.get('[data-testid="workout-card"]').should('have.length', 2);
    cy.contains('Fuerza tren superior').should('be.visible');
    cy.contains('Fuerza tren inferior').should('be.visible');
    cy.contains('Cardio matutino').should('not.exist');

    cy.get('[data-testid="category-filter"]').select('Todas');
    cy.get('[data-testid="workout-card"]').should('have.length', 6);
  });

  it('E2E 3: abre el detalle con ejercicios y calorías desde GraphQL y vuelve a la lista', () => {
    cy.get('a[aria-label="Ver detalle de Fuerza tren superior"]').click();

    cy.url().should('include', '/workouts/2');
    cy.contains('h2', 'Fuerza tren superior').should('be.visible');
    cy.get('[data-testid="workout-details"]').should('be.visible');
    cy.contains('320 kcal').should('be.visible');
    cy.contains('Press de banca: 4 series x 10 repeticiones').should('be.visible');
    cy.contains('Dominadas: 3 series x 8 repeticiones').should('be.visible');

    cy.contains('a', 'Volver a la lista').click();
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
    cy.get('[data-testid="workout-card"]').should('have.length', 6);
  });

  it('E2E 4: registra un entrenamiento como completado y conserva el progreso al recargar', () => {
    cy.get('[data-testid="progress-summary"]').should('contain', 'Completados: 0 de 6');

    cy.get('button[aria-label="Completar Cardio matutino"]').click();
    cy.get('button[aria-label="Completar HIIT express"]').click();
    cy.get('[data-testid="progress-summary"]')
      .should('contain', 'Completados: 2 de 6')
      .and('contain', '50 min');

    cy.reload();
    cy.get('[data-testid="progress-summary"]').should('contain', 'Completados: 2 de 6');
    cy.get('button[aria-label="Desmarcar Cardio matutino"]').should('have.attr', 'aria-pressed', 'true');
  });

  it('E2E 5: muestra un mensaje de error cuando GraphQL no entrega el detalle', () => {
    cy.get('a[aria-label="Ver detalle de Ruta en bicicleta"]').click();

    cy.contains('h2', 'Ruta en bicicleta').should('be.visible');
    cy.get('[role="alert"]').should('contain', 'No se pudo cargar el detalle del entrenamiento');
    cy.get('[data-testid="workout-details"]').should('not.exist');
  });
});

import { ApolloProvider } from '@apollo/client';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { createApolloClient } from './api/apolloClient';
import { routerFuture } from './config';

// Renderiza un componente con Apollo y Router, usando un cliente nuevo por prueba
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <ApolloProvider client={createApolloClient()}>
      <MemoryRouter initialEntries={[route]} future={routerFuture}>{ui}</MemoryRouter>
    </ApolloProvider>
  );
}

import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { App } from '../app/App';
import { createStore } from '../app/store';

/** Renders the whole app at an address, with a fresh store. */
export function renderApp(path = '/') {
  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
  return userEvent.setup();
}

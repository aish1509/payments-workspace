import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router';
import { App } from './app/App';
import { createStore } from './app/store';
import './styles/global.css';

// GitHub Pages can't route to pages that aren't files, so the address goes after a #.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={createStore()}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </StrictMode>,
);

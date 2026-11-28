import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import './index.css';
import { App } from './App';
import { LanguageProvider } from './i18n';

/** The preview build has no server, so routing stays in memory. */
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter;

const root = document.getElementById('root');
if (!root) throw new Error('#root ontbreekt in index.html');

createRoot(root).render(
  <StrictMode>
    <Router>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </Router>
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import { App } from './App';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// El HTML publicado ya trae el contenido. Si se generó otro año, el del pie cambió y se dibuja de nuevo.
if (root.dataset.year === String(new Date().getFullYear())) hydrateRoot(root, app);
else createRoot(root).render(app);

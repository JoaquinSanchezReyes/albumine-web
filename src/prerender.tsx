import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';

import { App } from './App';

/** El sitio como HTML, para que se vea antes de que cargue React. Lo usa scripts/prerender.mjs. */
export const html = renderToString(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Deja dist/index.html con el contenido, los estilos y la precarga de la letra, para que se vea sin esperar a React.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';

import { html } from '../node_modules/.prerender/prerender.js';

const dist = new URL('../dist/', import.meta.url);
const page = await readFile(new URL('index.html', dist), 'utf8');
const files = await readdir(new URL('assets/', dist));

const cssFile = files.find((file) => file.endsWith('.css'));
const css = (await readFile(new URL(`assets/${cssFile}`, dist), 'utf8')).replaceAll('url(./', 'url(./assets/');
const fonts = files
  .filter((file) => /-(400|700)-.*\.woff2$/.test(file))
  .map((file) => `<link rel="preload" href="./assets/${file}" as="font" type="font/woff2" crossorigin />`);

function replace(text, search, value) {
  if (!search.test(text)) throw new Error(`Prerender: no se encontró ${search}`);
  return text.replace(search, () => value);
}

let result = replace(page, /<link rel="stylesheet"[^>]*>/, `${fonts.join('\n    ')}\n    <style>${css}</style>`);
result = replace(result, /<div id="root"><\/div>/, `<div id="root" data-year="${new Date().getFullYear()}">${html}</div>`);

if (fonts.length !== 2 || result.includes('file://')) throw new Error('Prerender: rutas inesperadas en el HTML');

await writeFile(new URL('index.html', dist), result);
await rm(new URL(`assets/${cssFile}`, dist));

import { useState } from 'react';

import { ALBUM_COUNT, CATEGORIES, PLACES_CLAIM, THEME_ALBUMS, TOWN_ALBUMS, type Album } from '../lib/catalog';

const GROUPS = [
  { label: 'Por tema', albums: THEME_ALBUMS },
  { label: 'Por comuna', albums: TOWN_ALBUMS },
];

const SHORT = 6;

/** El catálogo del piloto. Cada cuadro es una lámina del álbum, con el color de su categoría. */
export function Albums() {
  const [group, setGroup] = useState(0);
  const [all, setAll] = useState(false);
  const { albums } = GROUPS[group];

  return (
    <section id="albumes" className="bg-white py-16 sm:py-24">
      <div className="banda">
        <h2 className="titulo max-w-[20ch]">{ALBUM_COUNT} álbumes para salir a llenar</h2>
        <p className="mt-4 max-w-[38rem] text-lg leading-relaxed">
          Son {PLACES_CLAIM} en Concepción y nueve comunas vecinas. Si un lugar está en varios álbumes, su lámina
          suma en todos.
        </p>

        <div role="group" aria-label="Ver álbumes" className="mt-8 inline-flex rounded-xl bg-superficie p-1">
          {GROUPS.map(({ label, albums }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === group}
              onClick={() => {
                setGroup(index);
                setAll(false);
              }}
              className="min-h-11 rounded-lg px-4 font-semibold transition-colors aria-pressed:bg-primary aria-pressed:text-white">
              {label} ({albums.length})
            </button>
          ))}
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {albums.map((album, index) => (
            // Los que no se muestran quedan en el HTML, para que los buscadores los lean.
            <li key={album.title} hidden={!all && index >= SHORT}>
              <AlbumCard album={album} />
            </li>
          ))}
        </ul>
        {!all && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="mt-5 min-h-13 w-full rounded-xl border border-borde px-6 font-semibold transition-colors hover:bg-superficie sm:w-auto">
            Ver los {albums.length} álbumes
          </button>
        )}

        <h3 className="mt-10 font-bold">Cada color es una categoría</h3>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {Object.values(CATEGORIES).map(({ label, fill }) => (
            <li key={label} className="flex items-center gap-2">
              <span aria-hidden className={`size-4 rounded ${fill}`} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AlbumCard({ album: { title, text, slots } }: { album: Album }) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-superficie p-5">
      <h3 className="text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-1 mb-4 leading-relaxed text-suave">{text}</p>
      <div className="mt-auto flex items-end justify-between gap-3">
        <div aria-hidden className="flex flex-wrap gap-1">
          {[...slots].map((code, index) => (
            <span
              key={index}
              className={`h-7 w-5 rounded ${CATEGORIES[code as keyof typeof CATEGORIES].fill}`}
            />
          ))}
        </div>
        <p className="text-sm font-semibold whitespace-nowrap">{slots.length} láminas</p>
      </div>
    </article>
  );
}

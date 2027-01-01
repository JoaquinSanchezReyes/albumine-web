import { useState } from 'react';

import { EmptySlot, Sticker } from '../components/Sticker';
import { ALBUM_XP, formatXp, levelIndex, LEVELS, PLACES, xpFor } from '../lib/game';

const START = [1, 2, 3];

/** El álbum de la app, para probarlo: al pegar láminas se mueven los XP, el nivel y el título. */
export function Preview() {
  const [collected, setCollected] = useState(START);
  const count = collected.length;
  const complete = count === PLACES.length;
  const xp = xpFor(count);
  const current = levelIndex(xp);

  return (
    <section id="la-app" className="bg-crema py-16 sm:py-24">
      <div className="banda">
        <h2 className="titulo max-w-[20ch]">Tu ciudad, convertida en álbum</h2>
        <p className="mt-4 max-w-[36rem] text-lg leading-relaxed">
          Este es el primer álbum. Te faltan dos láminas: tócalas y mira qué pasa.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <div className="rounded-3xl bg-white p-4 sm:p-7">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Concepción icónica</h3>
            <p className="mt-1 text-suave">Los cinco lugares para empezar a conocer la ciudad.</p>
            <div className="mt-4 rounded-2xl bg-superficie p-4">
              <p className="flex justify-between font-semibold">
                <span>
                  {count} de {PLACES.length} lugares
                </span>
                <span className="text-primary">{(count / PLACES.length) * 100}%</span>
              </p>
              <Bar value={count / PLACES.length} />
              <p className="mt-2 text-sm text-suave">
                {complete ? `¡Álbum completo! Ganaste ${ALBUM_XP} XP extra.` : `Complétalo y gana ${ALBUM_XP} XP.`}
              </p>
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {PLACES.map((place) => (
                <li key={place.number}>
                  {collected.includes(place.number) ? (
                    <Sticker
                      place={place}
                      className={`h-full ${START.includes(place.number) ? '' : 'animate-pegar'}`}
                    />
                  ) : (
                    <EmptySlot place={place} onCollect={() => setCollected([...collected, place.number])} />
                  )}
                </li>
              ))}
              <li className="flex flex-col items-center justify-center rounded-xl bg-primary p-3 text-center text-white">
                <span className="text-4xl font-bold tabular-nums sm:text-5xl">{formatXp(xp)}</span>
                <span className="font-semibold">XP</span>
                {count > START.length && (
                  <button
                    type="button"
                    onClick={() => setCollected(START)}
                    className="mt-3 min-h-11 px-2 text-sm font-semibold underline underline-offset-4">
                    Empezar de nuevo
                  </button>
                )}
              </li>
            </ul>
            <p role="status" className="sr-only">
              {count > START.length &&
                `${count} de ${PLACES.length} lugares, ${xp} XP, nivel ${LEVELS[current].name}.` +
                  (complete ? ' Ganaste el título Penquista de corazón.' : '')}
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:gap-8">
            <div className="flex-1 rounded-3xl bg-bosque p-5 text-white sm:p-7">
              <h3 className="text-2xl font-bold tracking-tight">De Turista a Leyenda</h3>
              <p className="mt-1">Ocho niveles que valen lo mismo en cualquier ciudad del mundo.</p>
              <ol className="mt-4">
                {LEVELS.map((level, index) => (
                  <li
                    key={level.name}
                    aria-current={index === current ? 'step' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 transition-colors ${
                      index === current ? 'bg-ambar font-bold text-tinta' : ''
                    }`}>
                    <span>{level.name}</span>
                    <span className="text-sm tabular-nums">{formatXp(level.minXp)} XP</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl bg-white p-5 sm:p-7">
              <h3 className="text-2xl font-bold tracking-tight">Un título por territorio</h3>
              <p className="mt-1 text-suave">Los niveles viajan contigo. Los títulos se ganan en cada lugar.</p>
              <div
                className={`mt-4 rounded-2xl p-4 transition-colors ${complete ? 'bg-ambar' : 'bg-superficie'}`}>
                <p className="text-sm">Concepción</p>
                <p className="text-xl font-bold tracking-tight">Penquista de corazón</p>
                <Bar value={count / PLACES.length} />
                <p className="mt-2 text-sm font-semibold">
                  {complete ? '¡Título ganado!' : `Llevas ${count} de ${PLACES.length} lugares`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bar({ value }: { value: number }) {
  return (
    <div aria-hidden className="mt-2 h-2.5 overflow-hidden rounded-full bg-white">
      <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${value * 100}%` }} />
    </div>
  );
}

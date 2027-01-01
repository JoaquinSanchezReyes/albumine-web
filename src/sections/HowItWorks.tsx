import type { ReactNode } from 'react';

import { PlacePicture } from '../components/PlacePicture';
import { PLACE_XP } from '../lib/game';

const PIN = 'M0 -31A31 31 0 0 1 31 0C31 19 14.5 33.5 0 52C-14.5 33.5 -31 19 -31 0A31 31 0 0 1 0 -31Z';

/** Un plano abstracto con el radio de 100 m alrededor del lugar. */
function RadiusScene() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden className="size-full">
      <rect width="320" height="240" fill="#FFF4D6" />
      <path d="M-20 70L340 20M-20 150L340 100M-20 230L340 180M50 -20L90 260M150 -20L190 260M250 -20L290 260" stroke="#fff" strokeWidth="13" />
      <circle cx="160" cy="128" r="88" fill="#0B6E5B" fillOpacity=".16" stroke="#0B6E5B" strokeWidth="2.500" strokeDasharray="7 6" />
      <path d="M160 128H248" stroke="#0B6E5B" strokeWidth="2.500" />
      <text x="212" y="119" textAnchor="middle" fontSize="17" fontWeight="700" fill="#0B4F42">100 m</text>
      <g transform="translate(160 76)">
        <path d={PIN} fill="#0B6E5B" />
        <circle r="17" fill="#FFC27A" />
      </g>
      <circle cx="122" cy="168" r="11" fill="#fff" />
      <circle cx="122" cy="168" r="7.500" fill="#1F5FA8" />
    </svg>
  );
}

function PhotoScene() {
  return (
    <div className="relative flex size-full items-center justify-center bg-ambar">
      <div className="relative w-[46%] rounded-2xl bg-tinta p-2">
        <PlacePicture picture="mirador" className="block w-full rounded-lg" />
        <span className="mx-auto mt-2 block size-8 rounded-full border-4 border-tinta bg-white ring-2 ring-white" />
      </div>
      <span className="absolute top-[16%] right-[11%] rotate-6 rounded-xl bg-primary px-3.5 py-2 text-2xl font-bold text-white shadow-lamina">
        +{PLACE_XP} XP
      </span>
    </div>
  );
}

function TitleScene() {
  return (
    <div className="flex size-full items-center justify-center bg-primary p-5">
      <div className="w-full max-w-[17rem] rounded-2xl bg-white p-5 text-center shadow-lamina">
        <svg viewBox="0 0 48 40" aria-hidden className="mx-auto h-12">
          <path d="M4 8L15 19L24 3L33 19L44 8L40 32H8Z" fill="#FFC27A" stroke="#0B4F42" strokeWidth="2.500" strokeLinejoin="round" />
          <path d="M8 37H40" stroke="#0B4F42" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p className="mt-2 text-sm text-suave">Ganaste un título</p>
        <p className="text-2xl leading-tight font-bold tracking-tight">Penquista de corazón</p>
      </div>
    </div>
  );
}

const STEPS: { title: string; text: string; scene: ReactNode }[] = [
  {
    title: 'Visita un lugar real',
    text: 'El GPS comprueba que estás ahí, normalmente a menos de 100 metros. Desde el sofá no vale.',
    scene: <RadiusScene />,
  },
  {
    title: 'Saca tu foto y gana XP',
    text: `La cámara te guía hasta la lámina más cercana. Tu foto la completa, y cada lugar nuevo suma ${PLACE_XP} XP.`,
    scene: <PhotoScene />,
  },
  {
    title: 'Completa y desbloquea',
    text: 'Llena álbumes, sube de nivel y gana títulos locales como «Penquista de corazón».',
    scene: <TitleScene />,
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white py-16 sm:py-24">
      <div className="banda">
        <h2 className="titulo max-w-[18ch]">Para llenar el álbum hay que salir</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
          {STEPS.map(({ title, text, scene }, index) => (
            <li key={title}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">{scene}</div>
              <h3 className="mt-5 text-xl font-bold tracking-tight">
                {index + 1}. {title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-suave">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

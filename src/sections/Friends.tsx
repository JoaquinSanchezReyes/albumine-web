import type { ReactNode } from 'react';

import icon from '../assets/icono-redondeado.svg';
import { Sticker } from '../components/Sticker';
import { CHALLENGE_XP, PLACES } from '../lib/game';

const [campanil, plaza, , mirador] = PLACES;

/** Quién aportó cada lámina del reto. Los espacios vacíos son las que faltan. */
const CONTRIBUTIONS = ['C', 'M', 'C', 'T', null, 'M', null];
const PERSON: Record<string, string> = { C: 'bg-primary text-white', M: 'bg-ambar', T: 'bg-mirador text-white' };

function ChallengeScene() {
  const done = CONTRIBUTIONS.filter(Boolean).length;
  return (
    <div className="flex size-full items-center justify-center bg-ambar p-5">
      <div className="w-full max-w-[18rem] rounded-2xl bg-white p-4 shadow-lamina">
        <p className="text-sm text-suave">Reto en grupo</p>
        <p className="text-xl font-bold tracking-tight">Barrio Universitario</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {CONTRIBUTIONS.map((person, index) => (
            <span
              key={index}
              className={`flex aspect-[3/4] items-center justify-center rounded-md font-bold ${
                person ? PERSON[person] : 'border-2 border-dashed border-borde'
              }`}>
              {person}
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm font-semibold">
          {done} de {CONTRIBUTIONS.length} láminas entre tres
        </p>
      </div>
    </div>
  );
}

function ShareScene() {
  return (
    <div className="flex size-full items-start justify-center overflow-hidden bg-crema pt-6">
      <div className="w-[56%] max-w-[13rem] rounded-t-3xl bg-primary px-5 pt-5 pb-10 text-center text-white ring-6 ring-tinta">
        <p className="flex items-center justify-center gap-1.5 text-sm font-bold">
          <img src={icon} alt="" width={20} height={20} />
          AlbuMine
        </p>
        <Sticker place={campanil} className="mt-3 rotate-2 text-left" />
      </div>
    </div>
  );
}

function PrivacyScene() {
  return (
    <div className="flex size-full items-start justify-center gap-3 overflow-hidden bg-primary px-5 pt-7">
      {[
        { place: mirador, label: 'Mis amigos', tilt: '-rotate-3' },
        { place: plaza, label: 'Solo yo', tilt: 'rotate-3' },
      ].map(({ place, label, tilt }) => (
        <div key={label} className={`relative w-[46%] max-w-[10rem] ${tilt}`}>
          <Sticker place={place} />
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ambar px-3 py-1 text-sm font-bold whitespace-nowrap text-tinta">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

const FEATURES: { title: string; text: string; scene: ReactNode }[] = [
  {
    title: 'Completen un álbum en grupo',
    text: `Arma un reto de 2 a 8 personas y repártanse los lugares. Al terminarlo, cada persona que aportó gana ${CHALLENGE_XP} XP.`,
    scene: <ChallengeScene />,
  },
  {
    title: 'Presume tus láminas',
    text: 'Tus amigos las ven en la app y les dan «me gusta». También puedes llevarlas a tus historias como imagen.',
    scene: <ShareScene />,
  },
  {
    title: 'Tú decides quién las ve',
    text: 'Comparte cada foto con tus amigos o guárdala solo para ti. Nadie más ve tu ubicación exacta.',
    scene: <PrivacyScene />,
  },
];

export function Friends() {
  return (
    <section id="con-amigos" className="bg-superficie py-16 sm:py-24">
      <div className="banda">
        <h2 className="titulo max-w-[18ch]">Entre amigos se llena más rápido</h2>
        <ul className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {FEATURES.map(({ title, text, scene }) => (
            <li key={title} className="sm:grid sm:grid-cols-2 sm:items-center sm:gap-8 lg:block">
              <div aria-hidden className="aspect-[4/3] overflow-hidden rounded-2xl">
                {scene}
              </div>
              <div className="mt-5 sm:mt-0 lg:mt-5">
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-suave">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

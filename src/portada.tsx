import { createRoot } from 'react-dom/client';

import icon from './assets/icono-redondeado.svg';
import { Hills } from './components/Hills';
import { Sticker } from './components/Sticker';
import { PLACES } from './lib/game';
import './index.css';

const [campanil, plaza, catedral] = PLACES;

/** La portada del sitio a 1200 × 630. Solo existe en desarrollo, para capturar public/portada-compartir.png. */
createRoot(document.getElementById('root')!).render(
  <div className="relative isolate h-[630px] w-[1200px] overflow-hidden bg-ambar">
    <div className="absolute top-10 right-10 -z-20 size-[30rem] rounded-full bg-crema" />
    <Hills className="absolute inset-x-0 bottom-0 -z-10 h-52" />
    <div className="absolute top-14 left-16 w-[35rem]">
      <p className="flex items-center gap-4 text-5xl font-bold tracking-[-0.02em]">
        <img src={icon} alt="" width={76} height={76} />
        AlbuMine
      </p>
      <p className="mt-8 text-[4.75rem] leading-[1.02] font-bold tracking-[-0.035em]">
        Colecciona el mundo, lámina por lámina
      </p>
    </div>
    <div className="absolute top-24 right-12 h-[27rem] w-[31rem] text-lg">
      <Sticker place={plaza} className="absolute top-10 left-0 w-[46%] -rotate-9" />
      <Sticker place={catedral} className="absolute top-12 right-0 w-[46%] rotate-8" />
      <Sticker place={campanil} className="absolute top-0 left-[25%] w-1/2 -rotate-1" />
    </div>
  </div>,
);

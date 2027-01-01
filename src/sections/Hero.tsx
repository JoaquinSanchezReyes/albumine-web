import { Hills } from '../components/Hills';
import { Sticker } from '../components/Sticker';
import { PLACES_CLAIM } from '../lib/catalog';
import { PLACES } from '../lib/game';

const [campanil, plaza, catedral] = PLACES;

/** El paisaje del ícono hecho pantalla: atardecer, sol y cerros, con las láminas encima. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ambar">
      <div
        aria-hidden
        className="absolute top-[24rem] -right-16 -z-20 size-80 rounded-full bg-crema lg:top-20 lg:right-[6%] lg:size-[32rem]"
      />
      <Hills className="absolute inset-x-0 bottom-0 -z-10 h-52 lg:h-72" />

      <div className="banda grid gap-10 pt-28 pb-14 lg:min-h-[46rem] lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-24 lg:pb-24">
        <div className="lg:pb-28">
          <h1 className="text-[2.625rem] leading-[1.02] font-bold tracking-[-0.035em] sm:text-6xl xl:text-7xl">
            Colecciona el mundo, lámina por lámina
          </h1>
          <p className="mt-5 max-w-[32rem] text-lg leading-relaxed sm:text-xl">
            Visita lugares reales, sácales una foto y pégalos en tu álbum. Partimos en Concepción, Chile,
            con {PLACES_CLAIM}.
          </p>
          <a href="#piloto" className="boton mt-7 w-full text-lg sm:w-auto">
            Únete al piloto en Concepción
          </a>
        </div>

        <div className="relative mx-auto h-[19rem] w-full max-w-[22rem] sm:h-[25rem] sm:max-w-[29rem] lg:mt-24 lg:h-[31rem]">
          <Sticker place={plaza} className="absolute top-8 left-0 w-[46%] -rotate-9" />
          <Sticker place={catedral} className="absolute top-10 right-0 w-[46%] rotate-8" />
          <Sticker place={campanil} className="absolute top-0 left-[25%] w-1/2 -rotate-1" />
        </div>
      </div>
    </section>
  );
}

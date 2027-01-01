import { ALBUM_COUNT, PLACES_CLAIM } from '../lib/catalog';

/** De afuera hacia adentro: cada territorio contiene al siguiente, igual que en la app. */
const RINGS = [
  { name: 'El mundo', r: 390, fill: '#0B6E5B', ink: '#fff', y: 78 },
  { name: 'Chile', r: 292, fill: '#1F8F78', ink: '#fff', y: 172 },
  { name: 'Biobío', r: 198, fill: '#FFC27A', ink: '#13211D', y: 264 },
  { name: 'Concepción', r: 108, fill: '#FFF4D6', ink: '#13211D', y: 366 },
];

const STAGES = [
  { name: 'Concepción', text: `El piloto: ${PLACES_CLAIM} y ${ALBUM_COUNT} álbumes, con nueve comunas vecinas incluidas.` },
  { name: 'Biobío', text: 'Después, el resto de la región, con sus propios álbumes.' },
  { name: 'Chile', text: 'Un país entero por coleccionar, ciudad a ciudad.' },
  { name: 'El mundo', text: 'Donde viajes, habrá un álbum esperándote.' },
];

export function Vision() {
  return (
    <section id="vision" className="overflow-hidden bg-bosque pt-16 text-white sm:pt-24">
      <div className="banda grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-end lg:gap-14">
        <div className="lg:pb-20">
          <h2 className="titulo">Hoy Concepción, mañana el mundo</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {STAGES.map(({ name, text }, index) => (
              <li key={name}>
                <h3 className="flex items-center gap-3 text-xl font-bold tracking-tight">
                  {name}
                  {index === 0 && (
                    <span className="rounded-md bg-ambar px-2 py-0.5 text-sm tracking-normal text-tinta">Partimos aquí</span>
                  )}
                </h3>
                <p className="mt-1 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <svg viewBox="0 0 800 400" aria-hidden className="-mx-3 block w-[calc(100%+1.5rem)] lg:mx-0 lg:w-full">
          {RINGS.map(({ name, r, fill, ink, y }) => (
            <g key={name}>
              <circle cx="400" cy="400" r={r} fill={fill} />
              <text x="400" y={y} textAnchor="middle" fontWeight="700" fill={ink} className="text-[36px] lg:text-[28px]">
                {name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}

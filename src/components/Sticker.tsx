import { CATEGORY_LABEL, type Category, type Place } from '../lib/game';
import { PlacePicture } from './PlacePicture';

const FILL: Record<Category, string> = {
  patrimonio: 'bg-patrimonio',
  plaza: 'bg-plaza',
  mirador: 'bg-mirador',
  naturaleza: 'bg-naturaleza',
};

const OUTLINE: Record<Category, string> = {
  patrimonio: 'border-patrimonio text-patrimonio',
  plaza: 'border-plaza text-plaza',
  mirador: 'border-mirador text-mirador',
  naturaleza: 'border-naturaleza text-naturaleza',
};

/** La lámina de la app: papel blanco, foto cuadrada y franja con categoría y número. */
export function Sticker({ place, className = '' }: { place: Place; className?: string }) {
  return (
    <div className={`flex flex-col rounded-xl bg-white p-2 text-tinta shadow-lamina ${className}`}>
      <PlacePicture picture={place.picture} className="block w-full rounded-lg" />
      <div
        className={`mt-1.5 flex justify-between gap-1 rounded-md px-2 py-0.5 text-[0.8125rem] font-bold text-white ${FILL[place.category]}`}>
        <span>{CATEGORY_LABEL[place.category]}</span>
        <span className="whitespace-nowrap">N.º {place.number}</span>
      </div>
      <p className="mt-1.5 leading-tight font-bold break-words hyphens-auto">{place.name}</p>
      <p className="mt-auto pt-0.5 text-sm text-suave">Concepción</p>
    </div>
  );
}

/** El espacio numerado que espera su lámina. En la demo se toca para pegarla. */
export function EmptySlot({ place, onCollect }: { place: Place; onCollect: () => void }) {
  return (
    <button
      type="button"
      onClick={onCollect}
      aria-label={`Pegar la lámina ${place.number}, ${place.name}`}
      className={`flex h-full w-full flex-col rounded-xl border-2 border-dashed bg-superficie p-2 text-left transition-colors hover:bg-white ${OUTLINE[place.category]}`}>
      <span className="flex aspect-square w-full flex-col items-center justify-center">
        <span className="text-6xl leading-none font-bold">{place.number}</span>
        <span className="mt-1 text-sm font-semibold">{CATEGORY_LABEL[place.category]}</span>
      </span>
      <span className="mt-auto leading-tight font-bold text-tinta">{place.name}</span>
      <span className="pt-0.5 text-sm font-semibold">Toca para pegarla</span>
    </button>
  );
}

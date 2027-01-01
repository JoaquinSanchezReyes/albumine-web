/**
 * Reglas y datos copiados de la app, para que la demo cuente lo mismo que el producto:
 * niveles en src/features/levels/levels.ts; lugares y XP en supabase/seed.sql.
 * El resto de los álbumes está en catalog.ts.
 * Si cambian allá, hay que cambiarlos aquí.
 */
export type Category = 'patrimonio' | 'plaza' | 'mirador' | 'naturaleza';

export type Place = {
  number: number;
  name: string;
  category: Category;
  picture: 'campanil' | 'plaza' | 'catedral' | 'mirador' | 'cascada';
};

export const CATEGORY_LABEL: Record<Category, string> = {
  patrimonio: 'Patrimonio',
  plaza: 'Plaza',
  mirador: 'Mirador',
  naturaleza: 'Naturaleza',
};

export const PLACES: Place[] = [
  { number: 1, name: 'Universidad de Concepción', category: 'patrimonio', picture: 'campanil' },
  { number: 2, name: 'Plaza Independencia', category: 'plaza', picture: 'plaza' },
  { number: 3, name: 'Catedral de Concepción', category: 'patrimonio', picture: 'catedral' },
  { number: 4, name: 'Mirador Alemán', category: 'mirador', picture: 'mirador' },
  { number: 5, name: 'Cascada del Parque', category: 'naturaleza', picture: 'cascada' },
];

export const PLACE_XP = 50;
export const ALBUM_XP = 200;
/** Por completar un reto en grupo (migración challenges de la app). */
export const CHALLENGE_XP = 100;

export const LEVELS = [
  { name: 'Turista', minXp: 0 },
  { name: 'Caminante', minXp: 100 },
  { name: 'Viajante', minXp: 300 },
  { name: 'Navegante', minXp: 700 },
  { name: 'Guía', minXp: 1500 },
  { name: 'Nómada', minXp: 3000 },
  { name: 'Cronista', minXp: 6000 },
  { name: 'Leyenda', minXp: 12000 },
];

export function xpFor(collected: number) {
  return collected * PLACE_XP + (collected === PLACES.length ? ALBUM_XP : 0);
}

export function levelIndex(xp: number) {
  return LEVELS.findLastIndex((level) => xp >= level.minXp);
}

/** 12000 → "12.000". Con es-CL los números de cuatro cifras también llevan punto. */
export function formatXp(xp: number) {
  return xp.toLocaleString('es-CL');
}

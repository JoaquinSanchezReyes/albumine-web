/**
 * Los álbumes de la app, copiados de supabase/seed.sql y supabase/migrations/ de su repositorio (31 de diciembre de 2026).
 * Si cambian allá, hay que cambiarlos aquí.
 */
export const CATEGORIES = {
  p: { label: 'Patrimonio', fill: 'bg-patrimonio' },
  z: { label: 'Plaza', fill: 'bg-plaza' },
  m: { label: 'Mirador', fill: 'bg-mirador' },
  n: { label: 'Naturaleza', fill: 'bg-naturaleza' },
  c: { label: 'Cultura', fill: 'bg-cultura' },
  f: { label: 'Cafetería', fill: 'bg-cafeteria' },
  r: { label: 'Restaurante', fill: 'bg-restaurante' },
  u: { label: 'Universidad', fill: 'bg-universidad' },
  t: { label: 'Tienda', fill: 'bg-tienda' },
  d: { label: 'Deporte', fill: 'bg-deporte' },
};

export type Album = {
  title: string;
  text: string;
  /** Una letra por lámina, en el orden del álbum: la categoría de cada lugar. */
  slots: string;
};

export const THEME_ALBUMS: Album[] = [
  { title: 'Ruta del rock', text: 'Escenarios y discos de la capital del rock chileno.', slots: 'npcpt' },
  { title: 'Leyendas penquistas', text: 'Lugares con relatos que pasan de generación en generación.', slots: 'nnppn' },
  { title: 'Ruta de las lagunas', text: 'Cinco lagunas en medio de la ciudad.', slots: 'nnnnn' },
  { title: 'Atardeceres', text: 'Playas, miradores y un puente para despedir el sol.', slots: 'mnnmmnnmm' },
  { title: 'Picadas y mercados', text: 'Dónde comer y hacer la feria como penquista.', slots: 'rrrrrcc' },
  { title: 'Cafeterías', text: 'Café, pasteles y helados para una pausa en el centro.', slots: 'ffffff' },
  { title: 'Barrio Universitario', text: 'El campus de la Universidad de Concepción y sus alrededores.', slots: 'ppcznpp' },
  { title: 'Historia penquista', text: 'Edificios, museos y lugares que cuentan la historia de la ciudad.', slots: 'ppppccp' },
  { title: 'Cerro, plazas y río', text: 'Del Cerro Caracol a la costanera del Biobío.', slots: 'mnzzzncnz' },
  { title: 'Centro penquista', text: 'Iglesias, edificios y huellas de la historia en pleno centro.', slots: 'pcpppppp' },
  { title: 'Barrios y puentes', text: 'Los puentes del Biobío y otros rincones fuera del centro.', slots: 'nccmmm' },
  { title: 'Cines y teatros', text: 'Salas de cine, escenarios y unas ruinas con historia.', slots: 'cccpccccc' },
  { title: 'Galerías y murales', text: 'Arte bajo techo y en la calle, con Condorito incluido.', slots: 'ccccccpc' },
  { title: 'Universidades', text: 'Los campus de una ciudad universitaria.', slots: 'puuuuuuu' },
  { title: 'Tiendas penquistas', text: 'Libros, discos, diseño local y una joyería de 1890.', slots: 'tttttt' },
  { title: 'Deporte', text: 'Estadios, gimnasios y pistas de skate.', slots: 'pdppdddd' },
  { title: 'Ruta del tren', text: 'Estaciones de ayer y de hoy.', slots: 'pppppp' },
  { title: 'Concepción icónica', text: 'Los cinco lugares para empezar a conocer la ciudad.', slots: 'pzpmn' },
];

/** Las comunas vecinas. Los lugares de Concepción se reparten en los álbumes de arriba. */
export const TOWN_ALBUMS: Album[] = [
  { title: 'Talcahuano', text: 'El puerto: el Huáscar, la bahía y las caletas.', slots: 'czcmpnc' },
  { title: 'Hualpén', text: 'Playas, caletas y senderos junto a la desembocadura del Biobío.', slots: 'cnnnmncc' },
  { title: 'Penco', text: 'La historia, las playas y Lirquén, frente a la bahía.', slots: 'pczpnmcn' },
  { title: 'Tomé', text: 'Playas, caletas y templos, desde Punta de Parra hasta Dichato.', slots: 'zppnncmnn' },
  { title: 'San Pedro de la Paz', text: 'Las lagunas, el humedal y el santuario al otro lado del Biobío.', slots: 'ncnpn' },
  { title: 'Chiguayante', text: 'Entre el Biobío y el cerro Manquimávida.', slots: 'zzcm' },
  { title: 'Hualqui', text: 'Plazas y vestigios Biobío arriba, hasta Talcamávida.', slots: 'zmpz' },
  { title: 'Coronel', text: 'Playas, humedal y memoria del carbón.', slots: 'zncnnpn' },
  { title: 'Lota', text: 'La historia del carbón, desde el parque hasta Chivilingo.', slots: 'ncpppppp' },
];

export const ALBUM_COUNT = THEME_ALBUMS.length + TOWN_ALBUMS.length;

/** La app tiene 152 lugares. Se redondea porque falta comprobar puntos en terreno y alguno puede salir. */
export const PLACES_CLAIM = 'más de 150 lugares';

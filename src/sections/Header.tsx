import icon from '../assets/icono-redondeado.svg';

const LINKS = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#la-app', label: 'La app' },
  { href: '#albumes', label: 'Álbumes' },
  { href: '#con-amigos', label: 'Con amigos' },
  { href: '#vision', label: 'Visión' },
];

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="banda flex h-20 items-center justify-between">
        <a href="./" className="flex items-center gap-3 text-2xl font-bold tracking-[-0.02em]">
          <img src={icon} alt="" width={44} height={44} />
          AlbuMine
        </a>
        <nav aria-label="Secciones" className="hidden items-center gap-5 font-semibold md:flex lg:gap-8">
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="py-3 underline-offset-4 hover:underline">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

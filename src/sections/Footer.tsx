import logo from '../assets/logo-sobre-oscuro.svg';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../site';

export function Footer() {
  const links = [
    ...(CONTACT_EMAIL ? [{ label: CONTACT_EMAIL, url: `mailto:${CONTACT_EMAIL}` }] : []),
    ...SOCIAL_LINKS,
  ];
  return (
    <footer className="bg-bosque pt-8 pb-10 text-white">
      <div className="banda">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <img src={logo} alt="AlbuMine" width={194} height={48} />
          {links.length > 0 ? (
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {links.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} className="inline-block py-2.5 font-semibold underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>Contacto y redes: muy pronto</p>
          )}
        </div>
        <p className="mt-6 text-sm">© {new Date().getFullYear()} AlbuMine SpA. Hecho en Concepción, Chile.</p>
      </div>
    </footer>
  );
}

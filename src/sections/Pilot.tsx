import { useEffect, useState, type FormEvent } from 'react';

import { Hills } from '../components/Hills';
import { joinWaitlist, waitlistOpen, type Phone } from '../lib/waitlist';

type Status = 'idle' | 'sending' | 'done' | 'error';

const PHONES: { value: Phone; label: string }[] = [
  { value: 'iphone', label: 'iPhone' },
  { value: 'android', label: 'Android' },
];

export function Pilot() {
  const [status, setStatus] = useState<Status>('idle');
  // El HTML llega antes que React. Hasta que React responda, enviar el formulario pondría el correo en la dirección.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus('sending');
    try {
      await joinWaitlist(String(data.get('email')), data.get('phone') as Phone);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="piloto" className="relative isolate overflow-hidden bg-ambar pt-16 pb-44 sm:pt-24 sm:pb-60">
      <Hills className="absolute inset-x-0 bottom-0 -z-10 h-40 sm:h-60" />
      <div className="banda grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <h2 className="titulo">Sé de los primeros en llenar el álbum</h2>
          <p className="mt-4 max-w-[32rem] text-lg leading-relaxed">
            Buscamos a quienes quieran recorrer Concepción y sus alrededores con AlbuMine antes que nadie. Deja tu correo y te
            avisamos cuando parta el piloto.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-lamina sm:p-8">
          {status === 'done' ? (
            <div role="status">
              <p className="text-2xl font-bold tracking-tight">¡Ya estás en la lista!</p>
              <p className="mt-2 leading-relaxed text-suave">
                Te escribiremos cuando parta el piloto. Mientras, piensa qué lugar vas a coleccionar primero.
              </p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label htmlFor="email" className="font-semibold">
                Tu correo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                className="mt-2 block min-h-13 w-full rounded-xl border border-borde bg-superficie px-4 text-base"
              />
              <fieldset className="mt-5">
                <legend className="font-semibold">Tu teléfono</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {PHONES.map(({ value, label }) => (
                    <label
                      key={value}
                      className="flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border border-borde px-4 has-checked:border-primary has-checked:bg-superficie has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
                      <input type="radio" name="phone" value={value} required className="size-5 accent-primary outline-none" />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" disabled={!waitlistOpen || !ready || status === 'sending'} className="boton mt-6 w-full text-lg">
                {!waitlistOpen
                  ? 'Inscripciones muy pronto'
                  : status === 'sending'
                    ? 'Enviando…'
                    : 'Únete al piloto en Concepción'}
              </button>
              {status === 'error' && (
                <p role="alert" className="mt-3 font-semibold text-error">
                  No pudimos guardar tu correo. Revisa tu conexión e inténtalo de nuevo.
                </p>
              )}
              <p className="mt-3 text-sm text-suave">Usaremos tu correo solo para el piloto de AlbuMine.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

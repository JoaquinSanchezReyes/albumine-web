import { WAITLIST_OPEN } from '../site';

const URL_BASE = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** Sin política publicada o sin conexión configurada, el sitio no ofrece un formulario que no debe o no puede guardar. */
export const waitlistOpen = WAITLIST_OPEN && Boolean(URL_BASE && KEY);

export type Phone = 'iphone' | 'android';

/** Guarda una inscripción. La tabla y sus permisos están en supabase/lista-de-espera.sql. */
export async function joinWaitlist(email: string, phone: Phone) {
  const response = await fetch(`${URL_BASE}/rest/v1/pilot_waitlist`, {
    method: 'POST',
    headers: { apikey: KEY!, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ email: email.trim().toLowerCase(), phone }),
  });
  // 409: ese correo ya estaba inscrito. Para la persona el resultado es el mismo.
  if (!response.ok && response.status !== 409) throw new Error(`Lista de espera: ${response.status}`);
}

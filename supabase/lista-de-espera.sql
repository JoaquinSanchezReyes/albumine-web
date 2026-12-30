-- Lista de espera del piloto. Se ejecuta una vez en el SQL Editor del proyecto de Supabase.
create table if not exists public.pilot_waitlist (
  email      text primary key
             check (email = lower(email) and char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone      text not null check (phone in ('iphone', 'android')),
  created_at timestamptz not null default now()
);

-- Desde el sitio solo se puede agregar. Nadie puede leer, cambiar ni borrar correos con la clave pública.
alter table public.pilot_waitlist enable row level security;
revoke all on public.pilot_waitlist from anon, authenticated;
grant insert (email, phone) on public.pilot_waitlist to anon;
drop policy if exists "Inscribirse desde la web" on public.pilot_waitlist;
create policy "Inscribirse desde la web" on public.pilot_waitlist for insert to anon with check (true);

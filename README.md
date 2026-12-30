# AlbuMine Web

Landing page de AlbuMine. React, Vite, TypeScript y Tailwind CSS.

```bash
npm install
npm run dev      # desarrollo
npm run build    # revisa tipos y genera dist/
```

## Dónde se cambia cada cosa

- **Secciones:** `src/sections/`, una por archivo.
- **Contacto y redes:** `src/site.ts`.
- **Lugares, XP y niveles de la demo:** `src/lib/game.ts`. Son los mismos de la app.
- **Colores y letra:** `src/index.css`.
- **Dibujos de las láminas:** `src/components/PlacePicture.tsx`.

## Publicar

1. En GitHub: Settings > Pages > Source: **GitHub Actions**.
2. Cada cambio en `main` se publica solo. La primera vez, ejecuta el flujo "Publicar en GitHub Pages" desde Actions.

Con un dominio propio, cambia las direcciones `og:` de `index.html`.

## Lista de espera

1. Ejecuta `supabase/lista-de-espera.sql` en el SQL Editor de Supabase.
2. En GitHub: Settings > Secrets and variables > Actions > Variables, crea `VITE_SUPABASE_URL` y
   `VITE_SUPABASE_PUBLISHABLE_KEY` (la clave pública, nunca la secreta).
3. Publica la política de privacidad y cambia `WAITLIST_OPEN` a `true` en `src/site.ts`.

Mientras falte algo de esto, el formulario aparece como "muy pronto".

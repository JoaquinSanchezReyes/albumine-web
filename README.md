# AlbuMine Web

Landing page de AlbuMine. React, Vite, TypeScript y Tailwind CSS.

```bash
npm install
npm run dev      # desarrollo
npm run build    # revisa tipos y genera dist/ con el contenido ya escrito en el HTML
```

## Dónde se cambia cada cosa

- **Secciones:** `src/sections/`, una por archivo.
- **Contacto y redes:** `src/site.ts`.
- **Lugares, XP y niveles de la demo:** `src/lib/game.ts`. Son los mismos de la app.
- **Catálogo de álbumes y categorías:** `src/lib/catalog.ts`. También viene de la app.
- **Colores y letra:** `src/index.css`.
- **Dibujos de las láminas:** `src/components/PlacePicture.tsx`.

## Publicar

1. En GitHub: Settings > Pages > Source: **GitHub Actions**.
2. Cada cambio en `main` se publica solo. La primera vez, ejecuta el flujo "Publicar en GitHub Pages" desde Actions.

Con un dominio propio, cambia la dirección en `index.html` (`canonical`, `og:url` y `og:image`) y en `public/sitemap.xml`.

## Imagen al compartir

`public/portada-compartir.png` es la imagen que muestran WhatsApp y las redes. Usa los mismos dibujos del sitio.
Si cambian, abre `/portada.html` con `npm run dev`, captura la página a 1200 × 630 y reemplaza el archivo.

## Lista de espera

1. Ejecuta `supabase/lista-de-espera.sql` en el SQL Editor de Supabase.
2. En GitHub: Settings > Secrets and variables > Actions > Variables, crea `VITE_SUPABASE_URL` y
   `VITE_SUPABASE_PUBLISHABLE_KEY` (la clave pública, nunca la secreta).
3. Publica la política de privacidad y cambia `WAITLIST_OPEN` a `true` en `src/site.ts`.

Mientras falte algo de esto, el formulario aparece como "muy pronto".

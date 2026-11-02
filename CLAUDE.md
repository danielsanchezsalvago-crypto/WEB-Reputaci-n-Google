# WEB Reputación Google (ReseñasEnUnMomento, Murcia)

Nombre del negocio: ReseñasEnUnMomento (antes ReseñaTap; se cambió el 2026-11-03 porque reseñatap.es vende el mismo producto en España).

Web para que bares, peluquerías y tiendas de Murcia pidan una llamada o visita. Producto: placa NFC para reseñas de Google (15 €) y pack mensual (49 €/mes) con placa, gestión de reseñas y optimización de la ficha de Google Maps.

## Reglas
- Objetivo único de cada página: pedir llamada o visita.
- No inventar testimonios, cifras ni datos. Si falta algo: `[PENDIENTE]`. Los datos del negocio viven solo en `src/data/negocio.ts`; la lista de lo que falta está en `DATOS-PENDIENTES.md`.
- Castellano, frases cortas, sin lenguaje de anuncio.
- SEO local: Murcia en títulos, schema LocalBusiness, sitemap.
- Mobile first. Lighthouse 90+ en las cuatro categorías.
- Estética clara. Nada de fotos de stock.
- Fuentes alojadas en el proyecto (Fontsource), sin servicios de terceros que pongan cookies.

## Stack
Astro (salida estática) + Tailwind v4 (`@tailwindcss/vite`), `@astrojs/sitemap`. Despliegue en Netlify, formulario con Netlify Forms.

## Efectos guardados para más adelante
Al usuario le gustan GSAP (titular por palabras, placa que se inclina), Lenis (scroll suave) y patrones de React Bits, y un fondo de estrellas sutiles. Se dejaron fuera para llegar a Lighthouse 90+ en móvil. Proponerlos de nuevo con carga diferida o solo en escritorio cuando el rendimiento lo permita. Su Windows tiene "reducir animaciones" activado: si un efecto se condiciona a `prefers-reduced-motion`, no lo verá.

## Despliegue
- Web: https://resenasenunmomento.netlify.app (Netlify, plan gratuito, proyecto público; antes resenatap-murcia, que ya da 404). Site ID: a753d588-e7e6-48ef-9ae6-c5e56b58924d.
- Repo privado: github.com/danielsanchezsalvago-crypto/WEB-Reputaci-n-Google. Cada push a `main` publica solo.
- No hay Git en el PATH: usar el de GitHub Desktop (`%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`). El push funciona desde aquí: el repo usa como credencial la sesión de GitHub CLI (`C:\Program Files\GitHub CLI\gh.exe`, configurado en .git/config).
- Netlify CLI instalada (`netlify.cmd`) con sesión iniciada y la carpeta enlazada al proyecto. Volver a publicar sin commit: `netlify api createSiteBuild --data '{"site_id":"…"}'`.
- Netlify Forms activo y con aviso por email (probado el 2026-11-02).
- Indexación automática: la web lleva `noindex` mientras `pendientes()` (src/data/pendientes.ts) no esté vacía, incluido `legal.revisadoPorProfesional`. `npm run pendientes` lista lo que falta; también sale en cada build. `INDEXAR=no` en Netlify fuerza el `noindex`. `URL` la define Netlify y fija sitemap, canónicas y schema.
- La insignia «Powered by Netlify» no se puede quitar gratis: la barra del móvil sube su altura mientras se ve (BarraMovil.astro).

## Comandos
- `npm install`
- `npm run dev` (http://localhost:4321)
- `npm run build`

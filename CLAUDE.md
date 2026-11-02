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

## Efectos animados (src/components/Efectos.astro)
- Titular por palabras: CSS puro, partido al compilar (Portada.astro). No necesita JS.
- Estrellas tenues en la portada: canvas propio, solo se dibuja con la portada a la vista.
- GSAP (placa que se inclina, parallax, apariciones al hacer scroll) y Lenis (scroll suave): se importan cuando el navegador está libre. Lenis y la placa, solo con ratón (`pointer: fine`).
- Lighthouse con efectos (2026-11-03): rendimiento 99 móvil / 100 escritorio. SEO 66 solo por el `noindex` intencionado.
- Su Windows tiene "reducir animaciones" activado y quiere ver los efectos: no condicionarlos a `prefers-reduced-motion`.

## Despliegue
- Web: https://resenasenunmomento.netlify.app (Netlify, plan gratuito, proyecto público; antes resenatap-murcia, que ya da 404). Site ID: a753d588-e7e6-48ef-9ae6-c5e56b58924d.
- Repo privado: github.com/danielsanchezsalvago-crypto/WEB-Reputaci-n-Google. Cada push a `main` publica solo.
- No hay Git en el PATH: usar el de GitHub Desktop (`%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`). El push funciona desde aquí: el repo usa como credencial la sesión de GitHub CLI (`C:\Program Files\GitHub CLI\gh.exe`, configurado en .git/config). Si falla con «could not read Username», la sesión se ha cerrado: `gh auth status` lo confirma y el usuario vuelve a entrar con `gh auth login --web` en una pestaña de terminal (o pulsa «Push origin» en GitHub Desktop).
- Netlify CLI instalada (`netlify.cmd`) con sesión iniciada y la carpeta enlazada al proyecto. Volver a publicar sin commit: `netlify api createSiteBuild --data '{"site_id":"…"}'`.
- Netlify Forms activo y con aviso por email (probado el 2026-11-02).
- Indexación automática: la web lleva `noindex` mientras `pendientes()` (src/data/pendientes.ts) no esté vacía, incluido `legal.revisadoPorProfesional`. `npm run pendientes` lista lo que falta; también sale en cada build. `INDEXAR=no` en Netlify fuerza el `noindex`. `URL` la define Netlify y fija sitemap, canónicas y schema.
- La insignia «Powered by Netlify» no se puede quitar gratis: la barra del móvil sube su altura mientras se ve (BarraMovil.astro).

## Comandos
- `npm install`
- `npm run dev` (http://localhost:4321)
- `npm run build`

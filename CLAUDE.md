# WEB Reputación Google (ReseñasEnUnMomento, Murcia)

Nombre del negocio: ReseñasEnUnMomento (antes ReseñaTap; se cambió el 2026-11-03 porque reseñatap.es vende el mismo producto en España).

Web para que bares, peluquerías y tiendas de Murcia pidan una llamada o visita. Producto: placa NFC para reseñas de Google (15 €) y pack mensual (29 €/mes desde el 2026-11-12; antes 49 €) con placa, gestión de reseñas y optimización de la ficha de Google Maps.

## Reglas
- Objetivo único de cada página: pedir llamada o visita.
- Los clientes llegan por visitas en persona (placa en mano, tarjeta con QR), no por Google: la web tiene que dar confianza y llevar a WhatsApp.
- Textos en primera persona del singular: Daniel trabaja solo («pongo», «respondo»), nunca «nosotros / el equipo». Excepciones naturales: «Hablamos», «Vamos a cambiar eso».
- No inventar testimonios, cifras ni datos. Si falta algo: `[PENDIENTE]`. Los datos del negocio viven solo en `src/data/negocio.ts`; la lista de lo que falta está en `DATOS-PENDIENTES.md`.
- Castellano, frases cortas, sin lenguaje de anuncio.
- SEO local: Murcia en títulos, schema LocalBusiness, sitemap.
- Mobile first. Lighthouse 90+ en las cuatro categorías.
- Estética clara. Nada de fotos de stock.
- Fuentes alojadas en el proyecto (Fontsource), sin servicios de terceros que pongan cookies.

## Stack
Astro (salida estática) + Tailwind v4 (`@tailwindcss/vite`), `@astrojs/sitemap`. Despliegue en Vercel (y copia en Netlify). El formulario no usa servidor: abre WhatsApp con el mensaje escrito.

## Estilo (rediseño 2026-11-03, skill `frontend-design` de Anthropic)
- Color de marca `sol` a sangre en portada, pack y contacto. En prueba desde 2026-11-09: azul cielo #8fcbff, con grises azulados, `azul` (#1f6fc4) para detalles sobre blanco y las estrellas siempre en dorado (`estrella`). Antes: amarillo #f2c230 y, brevemente, coral #ff6a4d. Cada prueba de color es un commit aparte para poder revertirla. Además: tinta azul noche; blanco y gris frío (`niebla`) en el resto. Se dejó el crema + serif porque es el aspecto genérico de las webs hechas con IA.
- Una sola familia: Archivo variable con eje de anchura (`@fontsource-variable/archivo/wdth.css`). Titulares estrechos (`font-stretch` 65–75 %) y gruesos, como un rótulo; texto a anchura normal.
- Sin etiquetas encima de los títulos, sin tarjetas idénticas, sin sombras decorativas; el texto corrido va en tinta, no en gris.
- La placa dibujada (Placa.astro) reproduce el producto real: expositor A6 en vertical con peana, NFC y QR. Si cambia el producto, cambiar el dibujo. La web no muestra las medidas de la placa (quitadas el 2026-11-12 a petición de Daniel).
- Fotos reales: Galeria.astro lee `src/assets/placas/` y la sección solo aparece si hay fotos. Solo fotos propias.
- QuienSoy.astro: Daniel en primera persona. Foto de `src/assets/quien-soy/`; sin foto, solo texto.
- VideoDemo.astro: vídeo de `src/assets/demo/*.mp4` (póster con el mismo nombre). Sin vídeo, no hay sección. Avisa en el build si pasa de 3 MB.
- Placa: el texto es «¿Qué tal tu experiencia? Déjanos tu opinión en Google» (pregunta neutra; «¿Te ha gustado?» solo invitaba a los contentos y choca con las normas de Google).
- Imagen para compartir: `public/og.png` (1200 × 630), generada desde `marca/og.html` con Chrome sin ventana. Si cambia la paleta o la frase, regenerarla.
- Repaso con skills (2026-11-12): `better-accessibility`, `mobile-native`, `better-typography` y `schema`.
  - Todos los `:hover` van dentro de `@media (hover: hover) and (pointer: fine)` para que no se queden pegados en el móvil.
  - Hay un enlace «Saltar al contenido», y `main` lleva `id="contenido"`.
  - El viewport lleva `viewport-fit=cover`.
  - Los avisos de la calculadora y del formulario usan una región `role="status"` que ya existe vacía.
  - El vídeo de la demo tiene botón de pausa.
  - El schema es un `@graph` con ProfessionalService y WebSite. No lleva FAQPage, porque Google ya no lo muestra.
- Guías aplicadas (2026-11-03): `frontend-design` (Anthropic, instalada) y, leídas sin instalar, `copywriting` (coreyhaines31), `taste-skill` e `impeccable`.

## Efectos animados
- Titular por palabras: CSS puro, partido al compilar (Portada.astro). No necesita JS.
- Rediseño «smooth» (2026-11-09, skill `design-taste-frontend`):
  - Portada (2.ª versión): es la pared del local. Abajo, la barra azul (`.barra`) sigue sin corte en Manifiesto. La placa está apoyada en ella, salen ondas NFC y 5 estrellas blancas que quedan en arco. Con ratón, las estrellas siguen al cursor.
  - Manifiesto.astro: frase grande en tinta. Las palabras se encienden con el scroll (GSAP scrub).
  - Precios: el pack va en amarillo con una estrella que gira al bajar, los precios cuentan desde 0 y las viñetas saltan.
  - Calculadora en tinta, con un medidor de 5 estrellas que se llena con la nota.
  - Títulos de sección: se destapan al entrar. Preguntas: se despliegan suaves (`::details-content`). Pie: las letras del rótulo suben.
  - `[data-revelar]`: Efectos le pone `.oculto` y se lo quita al entrar en pantalla. El CSS de cada componente anima ese cambio.
  - ComoFunciona.astro: historia en 4 pasos. El escenario (placa + móvil) es `sticky` y cambia según el paso que cruza el centro (IntersectionObserver y transiciones CSS). Sin secuestrar el scroll.
  - Las secciones son «hojas» (`.hoja` en global.css): esquinas redondeadas que se montan sobre la anterior.
  - No añadir fade-ups en cada sección: los momentos grandes ya son estos dos.
- Efectos.astro: GSAP (placa que se inclina con el ratón, parallax, frase del manifiesto) y Lenis (scroll suave). Se importan cuando el navegador está libre. Lenis y la inclinación, solo con ratón (`pointer: fine`).
- La calculadora cuenta la cifra desde 0 al calcular.
- Lighthouse con los efectos anteriores (2026-11-03): rendimiento 99 móvil / 100 escritorio. SEO 66 solo por el `noindex` intencionado. Sin medir tras el rediseño.
- Su Windows tiene "reducir animaciones" activado y quiere ver los efectos: no condicionarlos a `prefers-reduced-motion`.

## Despliegue
- **Vercel (activa, desde 2026-11-10):** https://resenasenunmomento.vercel.app. Proyecto `resenasenunmomento`, equipo `web-nfc`. Se publica sola con cada push a `main`.
- **Netlify (pausada):** https://resenasenunmomento.netlify.app (antes resenatap-murcia, que ya da 404). Site ID: a753d588-e7e6-48ef-9ae6-c5e56b58924d. Créditos del plan gratuito agotados hasta el 2026-12-02 (cada publicación gasta 15): no relanzarla antes.
- Dirección pública (astro.config.mjs): `URL` (Netlify), si no `https://` + `VERCEL_PROJECT_PRODUCTION_URL` (Vercel), si no la de Vercel. Fija canonical, og:url, og:image, sitemap y schema.
- Formulario de contacto: sin servidor. Monta un mensaje (nombre, negocio, tipo, llamada o visita, franja) y abre `wa.me` al número de `negocio.whatsapp`. Franjas solo dentro del horario (15:30-23:00). Ya no hay Netlify Forms ni página `/gracias`.
- Repo privado: github.com/danielsanchezsalvago-crypto/WEB-Reputaci-n-Google.
- No hay Git en el PATH: usar el de GitHub Desktop (`%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`). El push funciona desde aquí: el repo usa como credencial la sesión de GitHub CLI (`C:\Program Files\GitHub CLI\gh.exe`, configurado en .git/config). Si falla con «could not read Username», la sesión se ha cerrado: `gh auth status` lo confirma y el usuario vuelve a entrar con `gh auth login --web` en una pestaña de terminal (o pulsa «Push origin» en GitHub Desktop).
- Netlify CLI instalada (`netlify.cmd`) con sesión iniciada y la carpeta enlazada al proyecto. Volver a publicar sin commit: `netlify api createSiteBuild --data '{"site_id":"…"}'`.
- Indexación automática: la web lleva `noindex` mientras `pendientes()` (src/data/pendientes.ts) no esté vacía, incluido `legal.revisadoPorProfesional`. `npm run pendientes` lista lo que falta; también sale en cada build. `INDEXAR=no` fuerza el `noindex`. No quitar el `noindex` hasta tener dominio propio y la revisión legal.
- La insignia «Powered by Netlify» no se puede quitar gratis: la barra del móvil sube su altura mientras se ve (BarraMovil.astro).

## Comandos
- `npm install`
- `npm run dev` (http://localhost:4321)
- `npm run build`

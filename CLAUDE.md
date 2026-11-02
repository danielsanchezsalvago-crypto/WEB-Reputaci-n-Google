# WEB Reputación Google (ReseñaTap, Murcia)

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

## Comandos
- `npm install`
- `npm run dev` (http://localhost:4321)
- `npm run build`

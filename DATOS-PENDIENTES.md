# Datos pendientes

Todo lo que aparece como [PENDIENTE] en la web sale de aquí. Rellena lo que sepas y se cambia en `src/data/negocio.ts`.

La lista exacta y al día la da `npm run pendientes` (también aparece en cada compilación). Cuando quede vacía, la web se abre a Google sola en la siguiente publicación.

## Empresa y legal
- [x] Nombre comercial: ReseñasEnUnMomento
- [ ] Titular o razón social
- [ ] NIF / CIF
- [ ] Dirección fiscal
- [ ] ¿Local abierto al público o solo servicio a domicilio?
- [ ] Email de contacto
- [ ] Teléfono
- [ ] Número de WhatsApp (con prefijo 34)
- [ ] Horario de atención

- [ ] Datos del Registro Mercantil (solo si es una sociedad)
- [ ] Juzgados competentes para el aviso legal
- [ ] Plazo para borrar los datos de contactos que no se hacen clientes
- [ ] Base de las transferencias a Netlify (EE. UU.): Marco de Privacidad UE-EE. UU. o cláusulas contractuales tipo
- [ ] Revisión de las páginas legales por un profesional

## Precios
- [x] Placa NFC: 15 €
- [x] Pack mensual (2026-12-02): 49 €/mes desde el primer mes, sin alta. Si antes compró la placa y contrata el pack en 30 días, se le descuentan los 15 €. Ya no hay oferta de lanzamiento (`precios.lanzamiento.activa: false`).
- [ ] Gestoría: ¿puedo facturar ya? ¿Cuánto cuesta al mes ser autónomo? Con eso: cuántos packs cubren gastos y si la web puede decir «con factura».
- [ ] Cómo se cobra el pack cada mes (domiciliación, Bizum, transferencia) y qué pasa si alguien no paga.
- [ ] Acuerdo escrito para el acceso a la ficha de Google (y para los datos de los clientes del negocio).
- [ ] Qué pasa con la placa si el cliente deja el pack.
- [ ] ¿IVA incluido en ambos precios?
- [ ] ¿El pack tiene permanencia? ¿Cuánto?
- [ ] Precio de placas extra dentro del pack
- [ ] ¿Coste de envío o instalación?

## Servicio
- [ ] Plazo para responder cada reseña
- [ ] Qué incluye la optimización de la ficha (lista concreta)
- [ ] ¿Hay informe mensual? ¿Qué incluye?
- [ ] Zona que cubres (Murcia capital, pedanías, región)
- [ ] Plazo desde que el cliente contrata hasta que tiene la placa

## Placa
- [ ] Medidas y material
- [ ] Colores disponibles
- [ ] ¿Lleva QR de respaldo?
- [ ] ¿Se puede reprogramar?

## Fotos de la placa (opcional, pero es lo que más ayuda a vender)
- [ ] Fotos propias de la placa puesta en negocios reales (con permiso del dueño). Nada de stock ni fotos de otros vendedores.
  Se dejan en `src/assets/placas/`. El nombre del archivo es el texto alternativo: `01-barra-de-un-bar.jpg`. La primera sale grande.
  Con 3 a 7 fotos aparece sola la sección «Así queda en un negocio». Mejor en vertical, con luz natural y la placa enfocada.

## Foto y vídeo (encargo del 2026-11-10)
- [ ] Foto de Daniel para «Quién soy»: en `src/assets/quien-soy/` (jpg, png o webp; mejor vertical). Sin foto, la sección sale solo con texto.
- [ ] Revisar la frase de «por qué lo hago» en `src/components/QuienSoy.astro` y cambiarla si no la dirías así.
- [ ] Vídeo de la demo (unos 10 s, sin sonido, en vertical): `src/assets/demo/demo.mp4` y, si quieres póster, `demo.jpg`. Menos de 3 MB. La sección «Así funciona de verdad» aparece sola.

## Decisión pendiente
- [x] Precios (confirmados el 2026-11-12, cambiados el 2026-12-02 tras el consejo de precios): placa 15 €; pack 49 €/mes sin alta; oferta de lanzamiento desactivada.
- [ ] Tras 10 ofertas del pack, revisar las objeciones. Si la pega es la cuota, explicar mejor el valor; no bajar el precio.

## Web
- [ ] Dominio (lo necesita el sitemap y el schema)
- [ ] Logo (si no hay, se usa el nombre en texto)

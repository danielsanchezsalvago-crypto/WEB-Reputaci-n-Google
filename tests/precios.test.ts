// Tests de los precios (decididos el 2026-12-02 tras el consejo de precios).
// Si un día cambian a propósito, cambiar también estos tests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { precios, servicio } from '../src/data/negocio.ts';

const leer = (ruta: string) => readFileSync(new URL(ruta, import.meta.url), 'utf8');
const preciosAstro = leer('../src/components/Precios.astro');

test('pack a 49 €/mes, sin alta y sin oferta de lanzamiento', () => {
  assert.equal(precios.pack.importe, 49);
  assert.equal(precios.pack.alta, 0);
  assert.equal(precios.lanzamiento.activa, false);
});

test('placa a 15 € que se descuenta del pack en 30 días', () => {
  assert.equal(precios.placa.importe, 15);
  assert.equal(precios.placa.diasDescuento, 30);
  assert.match(preciosAstro, /precios\.placa\.diasDescuento/);
});

test('sin permanencia y qué pasa con la ficha al darse de baja, en la tarjeta del pack', () => {
  assert.match(precios.permanencia, /^Sin permanencia/);
  assert.match(preciosAstro, /class="sin-permanencia/);
  assert.match(preciosAstro, /servicio\.bajaFicha/);
  assert.match(leer('../src/components/Preguntas.astro'), /servicio\.bajaFicha/);
});

test('los compromisos del pack salen en la tarjeta', () => {
  for (const clave of ['primeraSemana', 'informeMensual', 'plazoRespuesta', 'optimizacionFicha']) {
    assert.match(preciosAstro, new RegExp(`servicio\\.${clave}`), `falta servicio.${clave} en Precios.astro`);
  }
  for (const texto of [servicio.primeraSemana, servicio.informeMensual, servicio.bajaFicha]) {
    assert.match(texto, /\.$/, `debe acabar en punto: ${texto}`);
    assert.doesNotMatch(texto, /\b(nosotros|hacemos|mandamos|quitamos)\b/i, texto);
  }
});

test('la cuota de alta solo se enseña si es mayor que 0', () => {
  // Ningún «Alta: … €» fijo en el componente: siempre condicionado a `alta > 0`.
  assert.doesNotMatch(preciosAstro, /precios\.pack\.alta\}/);
  assert.match(preciosAstro, /alta > 0/);
});

test('Precios.astro no escribe cifras a mano: salen de negocio.ts', () => {
  const plantilla = preciosAstro.split('<style>')[0].split('---').slice(2).join('---');
  const texto = plantilla.replace(/<[^>]+>/g, ' ').replace(/\{[^}]*\}/g, ' ');
  assert.doesNotMatch(texto, /\d+\s*€/, 'hay un precio escrito a mano en Precios.astro');
});

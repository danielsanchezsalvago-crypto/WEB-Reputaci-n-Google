// Tests de la sección «Lo que hago por ti». Se ejecutan con `npm test` (node --test, sin dependencias).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { puntos, etiquetas } from '../src/data/loQueHago.ts';
import { servicio, placa, PENDIENTE } from '../src/data/negocio.ts';

const leer = (ruta: string) => readFileSync(new URL(ruta, import.meta.url), 'utf8');
const textos = puntos.map((p) => `${p.titulo}. ${p.texto}`);

test('hay puntos de la placa y del pack, y todos tienen etiqueta', () => {
  assert.ok(puntos.length >= 4);
  assert.ok(puntos.some((p) => p.cuando === 'placa'));
  assert.ok(puntos.some((p) => p.cuando === 'pack'));
  for (const p of puntos) assert.ok(etiquetas[p.cuando], `sin etiqueta: ${p.cuando}`);
});

test('con los datos actuales no falta nada y cada punto tiene texto', () => {
  for (const p of puntos) {
    assert.equal(p.falta, '', `«${p.titulo}» marca como pendiente: ${p.falta}`);
    assert.ok(p.titulo.trim().length > 0);
    assert.ok(p.texto.trim().length > 0, `«${p.titulo}» no tiene texto`);
    assert.match(p.texto, /\.$/, `«${p.titulo}» debe acabar en punto`);
  }
});

test('ningún texto lleva la marca de pendiente', () => {
  for (const t of textos) assert.ok(!t.includes(PENDIENTE), t);
});

test('en primera persona del singular: nada de «nosotros» ni «el equipo»', () => {
  const plural = /\b(nosotros|nuestr[oa]s?|equipo|hacemos|ponemos|respondemos|cuidamos|llamamos|contestamos|llevamos|reprogramamos)\b/i;
  for (const t of textos) assert.doesNotMatch(t, plural, t);
});

test('frases cortas: ninguna pasa de 16 palabras', () => {
  for (const t of textos) {
    for (const frase of t.split(/(?<=\.)\s+/)) {
      const palabras = frase.split(/\s+/).filter(Boolean).length;
      assert.ok(palabras <= 16, `${palabras} palabras: «${frase}»`);
    }
  }
});

test('solo promete lo que dice negocio.ts', () => {
  const todo = textos.join(' ');
  assert.ok(todo.includes(servicio.plazoRespuesta), 'falta el plazo de respuesta');
  assert.ok(todo.includes(servicio.avisoNegativas), 'falta el aviso de negativas');
  assert.ok(todo.includes(servicio.optimizacionFicha), 'falta la lista de la ficha');
  assert.ok(todo.includes(servicio.plazoLlamada), 'falta el plazo de llamada');
  assert.ok(todo.includes(placa.entrega), 'falta la entrega de la placa');
  assert.ok(todo.includes(servicio.primeraSemana), 'falta lo de la primera semana');
  assert.ok(todo.includes(servicio.informeMensual), 'falta el resumen mensual');
  // Ninguna cifra que no venga de los datos: los únicos números permitidos son los de negocio.ts.
  const permitidas = new Set(`${servicio.plazoRespuesta} ${servicio.plazoLlamada}`.match(/\d+/g) ?? []);
  for (const n of todo.match(/\d+/g) ?? []) assert.ok(permitidas.has(n), `cifra sin respaldo: ${n}`);
});

test('la portada incluye la sección justo antes de los precios', () => {
  const index = leer('../src/pages/index.astro');
  assert.match(index, /import LoQueHago from '\.\.\/components\/LoQueHago\.astro'/);
  const a = index.indexOf('<LoQueHago />');
  const b = index.indexOf('<Precios />');
  assert.ok(a > -1, 'falta <LoQueHago /> en index.astro');
  assert.ok(a < b, '<LoQueHago /> debe ir antes de <Precios />');
});

test('la sección tiene ancla, titular enlazado y botón a contacto', () => {
  const c = leer('../src/components/LoQueHago.astro');
  assert.match(c, /id="lo-que-hago"/);
  assert.match(c, /aria-labelledby="lo-que-hago-titulo"/);
  assert.match(c, /<h2 id="lo-que-hago-titulo"[^>]*>Lo que hago por ti<\/h2>/);
  assert.match(c, /href="#contacto"/);
  // Regla del proyecto: los :hover van solo con ratón.
  assert.doesNotMatch(c.replace(/@media \(hover: hover\)[\s\S]*?\n  \}/g, ''), /:hover/);
});

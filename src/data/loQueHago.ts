// Sección «Lo que hago por ti»: lo que Daniel hace en persona, sacado de los datos de negocio.ts.
// Nada se inventa aquí: cada punto se monta con datos que ya están en negocio.ts.
// Si falta alguno de esos datos, el punto sale marcado como pendiente (`falta`) en vez de prometer algo sin confirmar.
import { negocio, servicio, placa, esPendiente } from './negocio.ts';

export type Cuando = 'placa' | 'pack' | 'siempre';

export interface Punto {
  titulo: string;
  texto: string;
  cuando: Cuando;
  // Qué dato falta en negocio.ts, si falta alguno. Vacío = el punto está completo.
  falta: string;
}

export const etiquetas: Record<Cuando, string> = {
  placa: 'Con la placa',
  pack: 'Con el pack',
  siempre: 'Siempre',
};

// Monta un punto solo si sus datos están; si no, lo deja marcado con lo que falta.
function punto(
  titulo: string,
  cuando: Cuando,
  datos: Record<string, string>,
  texto: () => string,
): Punto {
  const faltan = Object.entries(datos)
    .filter(([, valor]) => esPendiente(valor))
    .map(([nombre]) => nombre);
  return { titulo, cuando, falta: faltan.join(', '), texto: faltan.length ? '' : texto() };
}

// Las respuestas «Sí. …» de negocio.ts sirven solo si confirman que sí.
// (Sin \b: con la «í» no hay límite de palabra en las expresiones regulares de JS.)
const confirma = (valor: string) => (/^sí(?![\p{L}\p{N}])/iu.test(valor.trim()) ? valor : '');

export const puntos: Punto[] = [
  punto('Pongo la placa en tu local', 'placa', { 'placa.entrega': placa.entrega }, () =>
    `${placa.entrega} Va programada con el enlace a tu ficha de Google.`,
  ),
  punto('Si cambias de enlace, la reprogramo', 'placa', { 'placa.reprogramable': confirma(placa.reprogramable) }, () =>
    'Si cambias de ficha o de enlace, me avisas y la dejo al día.',
  ),
  punto('Respondo todas tus reseñas', 'pack', {
    'servicio.plazoRespuesta': servicio.plazoRespuesta,
    'servicio.avisoNegativas': servicio.avisoNegativas,
  }, () =>
    `Lo hago en ${servicio.plazoRespuesta}, con el tono que me digas. ${servicio.avisoNegativas}`,
  ),
  punto('Cuido tu ficha de Google Maps', 'pack', {
    'servicio.primeraSemana': servicio.primeraSemana,
    'servicio.optimizacionFicha': servicio.optimizacionFicha,
  }, () =>
    `${servicio.primeraSemana} Después pongo al día ${servicio.optimizacionFicha}`,
  ),
  punto('Te cuento lo que hago', 'pack', { 'servicio.informeMensual': servicio.informeMensual }, () =>
    `${servicio.informeMensual} Así ves el trabajo sin tener que preguntar.`,
  ),
  punto('Hablas conmigo', 'siempre', { 'servicio.plazoLlamada': servicio.plazoLlamada }, () =>
    `Si me escribes, te contesto yo. Te llamo en ${servicio.plazoLlamada}. Trabajo en ${negocio.zona}.`,
  ),
];

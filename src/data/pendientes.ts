// Lista lo que falta para publicar la web completa. La usan la compilación (para avisar)
// y Base.astro (la web no se indexa en Google mientras esta lista no esté vacía).
import { PENDIENTE, negocio, precios, servicio, placa, legal } from './negocio.ts';

function recorrer(obj: Record<string, unknown>, ruta: string, faltan: string[]) {
  for (const [clave, valor] of Object.entries(obj)) {
    const aqui = `${ruta}.${clave}`;
    if (valor === PENDIENTE) faltan.push(aqui);
    else if (valor && typeof valor === 'object') recorrer(valor as Record<string, unknown>, aqui, faltan);
  }
}

export function pendientes(): string[] {
  const faltan: string[] = [];
  recorrer(negocio, 'negocio', faltan);
  recorrer(precios, 'precios', faltan);
  recorrer(servicio, 'servicio', faltan);
  recorrer(placa, 'placa', faltan);
  recorrer(legal, 'legal', faltan);
  if (!negocio.whatsapp) faltan.push('negocio.whatsapp');
  if (!servicio.demoUrl) faltan.push('servicio.demoUrl');
  if (!legal.revisadoPorProfesional) faltan.push('legal.revisadoPorProfesional');
  return faltan;
}

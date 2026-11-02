// npm run pendientes: muestra lo que falta. También se ejecuta antes de cada compilación (no la detiene).
import { pendientes } from '../src/data/pendientes.ts';

const faltan = pendientes();
if (faltan.length === 0) {
  console.log('✔ No queda nada pendiente: la web se abrirá a Google en esta compilación.');
} else {
  console.log(`⚠ Quedan ${faltan.length} datos pendientes (la web seguirá fuera de Google). Se rellenan en src/data/negocio.ts:`);
  for (const f of faltan) console.log(`  - ${f}`);
}

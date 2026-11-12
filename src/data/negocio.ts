// Única fuente de datos del negocio. Lo que falta va como PENDIENTE (ver DATOS-PENDIENTES.md).
export const PENDIENTE = '[PENDIENTE]';

export const negocio = {
  // Nombre definitivo; el mismo que en la ficha de Google Business.
  // Antes ReseñaTap: se cambió porque reseñatap.es vende lo mismo en España.
  nombre: 'ReseñasEnUnMomento',
  titular: 'Daniel Sánchez Salvago',
  nif: '58486950C',
  direccion: {
    calle: 'Calle Camino Agridulce, 36',
    cp: '30107',
    ciudad: 'Murcia',
    provincia: 'Murcia',
    pais: 'ES',
  },
  email: 'danielsanchezsalvago@gmail.com',
  telefono: '722 10 97 14',
  // Solo dígitos con prefijo, p. ej. 34600000000. Vacío = se muestra como pendiente.
  whatsapp: '34722109714',
  whatsappMensaje: 'Hola, tengo un negocio en Murcia y quiero información sobre la placa NFC para reseñas.',
  horario: 'Todos los días, de 15:30 a 23:00',
  horarioSchema: 'Mo-Su 15:30-23:00', // el mismo horario en el formato de schema.org
  zona: 'Murcia',
  zonaDetalle: 'En Murcia ciudad y sus pedanías.',
};

export const precios = {
  placa: { importe: 15, nota: 'pago único' },
  // Precio normal del pack y cuota de alta (optimización de la ficha + placas), como en la nota «Oferta» de Obsidian.
  pack: { importe: 49, nota: 'al mes', alta: 149 },
  // Oferta de lanzamiento (decidida el 2026-11-12): los primeros negocios pagan 29 €/mes los primeros meses y no pagan alta.
  // Cuando se cubran las plazas, poner `activa: false` y la web vuelve a mostrar el precio normal.
  lanzamiento: { activa: true, importe: 29, meses: 3, plazas: 3 },
  ivaIncluido: 'incluido',
  permanencia: 'Sin permanencia: te das de baja cuando quieras.',
};

export const servicio = {
  plazoRespuesta: 'menos de 48 horas',
  optimizacionFicha: 'categorías, servicios, horarios, descripción, fotos y publicaciones periódicas.',
  avisoNegativas: 'Las reseñas negativas te las enseño antes de responder.',
  plazoLlamada: 'menos de 24 horas',
  // Enlace al que apuntan el QR y el botón de la demo: el formulario de reseñas de la ficha de Google
  // de ReseñasEnUnMomento (Perfil de Empresa → «Pedir reseñas» → copiar enlace). Vacío = se muestra como pendiente.
  demoUrl: 'https://g.page/r/CTm__64ZY0EqEBM/review',
};

export const placa = {
  entrega: 'Te la llevo y la coloco en tu negocio.',
  llevaQr: 'Sí',
  reprogramable: 'Sí. Si cambias de ficha o de enlace, la reprogramo.',
};

export const legal = {
  registroMercantil: 'No aplica (persona física)', // si un día es una sociedad, poner aquí los datos del registro
  // Propuestas estándar: las debe validar quien revise los textos legales.
  juzgados: 'los de Murcia, salvo que la ley indique otros (si eres consumidor, los de tu domicilio)',
  plazoBorrado: '12 meses',
  transferenciasNetlify:
    'el Marco de Privacidad de Datos UE-EE. UU., en el que Netlify está certificada, y las cláusulas contractuales tipo de la Comisión Europea incluidas en su contrato de tratamiento de datos',
  // Vercel dice estar certificada en el DPF y su contrato de tratamiento de datos incluye las cláusulas tipo (vercel.com/legal/dpa).
  transferenciasVercel:
    'las cláusulas contractuales tipo de la Comisión Europea incluidas en su contrato de tratamiento de datos y el Marco de Privacidad de Datos UE-EE. UU., en el que Vercel indica que está certificada',
  // Cambiar a true solo cuando un profesional haya revisado aviso legal, privacidad y cookies.
  revisadoPorProfesional: false,
};

export const seo = {
  tituloBase: 'Placas NFC y reseñas de Google en Murcia',
  descripcion:
    'Placa NFC para que tus clientes te dejen reseña en Google con un toque. Respondo tus reseñas y cuido tu ficha de Google Maps. Bares, peluquerías y tiendas de Murcia.',
};

export const esPendiente = (v: string) => !v || v === PENDIENTE;

export const enlaceWhatsApp = negocio.whatsapp
  ? `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(negocio.whatsappMensaje)}`
  : '';

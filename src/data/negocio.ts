// Única fuente de datos del negocio. Lo que falta va como PENDIENTE (ver DATOS-PENDIENTES.md).
export const PENDIENTE = '[PENDIENTE]';

export const negocio = {
  nombre: 'ReseñaTap', // provisional
  titular: PENDIENTE,
  nif: '58486950C',
  direccion: {
    calle: 'Calle Camino Agridulce, 36',
    cp: PENDIENTE,
    ciudad: 'Murcia',
    provincia: 'Murcia',
    pais: 'ES',
  },
  email: PENDIENTE,
  telefono: PENDIENTE,
  // Solo dígitos con prefijo, p. ej. 34600000000. Vacío = se muestra como pendiente.
  whatsapp: '34722109714',
  whatsappMensaje: 'Hola, tengo un negocio en Murcia y quiero información sobre la placa NFC para reseñas.',
  horario: PENDIENTE,
  zona: 'Murcia',
  zonaDetalle: PENDIENTE, // capital, pedanías o toda la región
};

export const precios = {
  placa: { importe: 15, nota: 'pago único' },
  pack: { importe: 49, nota: 'al mes' },
  ivaIncluido: PENDIENTE,
  permanencia: PENDIENTE,
};

export const servicio = {
  plazoRespuesta: PENDIENTE,
  optimizacionFicha: PENDIENTE, // lista concreta: categorías, horarios, fotos, publicaciones...
  avisoNegativas: PENDIENTE,
  plazoLlamada: PENDIENTE,
  // Enlace al que apunta el QR de la demo. Vacío = se muestra como pendiente.
  demoUrl: '',
};

export const placa = {
  medidas: PENDIENTE,
  entrega: PENDIENTE,
  llevaQr: PENDIENTE,
  reprogramable: PENDIENTE,
};

export const legal = {
  registroMercantil: PENDIENTE, // datos del registro; si eres autónomo, escribe 'No aplica'
  juzgados: PENDIENTE, // p. ej. 'Juzgados y tribunales de Murcia, salvo que la ley indique otros'
  plazoBorrado: PENDIENTE, // p. ej. '12 meses'
  transferenciasNetlify: PENDIENTE, // p. ej. 'el Marco de Privacidad de Datos UE-EE. UU.'
  // Cambiar a true solo cuando un profesional haya revisado aviso legal, privacidad y cookies.
  revisadoPorProfesional: false,
};

export const seo = {
  tituloBase: 'Placas NFC y reseñas de Google en Murcia',
  descripcion:
    'Placa NFC para que tus clientes te dejen reseña en Google con un toque. Respondemos tus reseñas y cuidamos tu ficha de Google Maps. Bares, peluquerías y tiendas de Murcia.',
};

export const esPendiente = (v: string) => !v || v === PENDIENTE;

export const enlaceWhatsApp = negocio.whatsapp
  ? `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(negocio.whatsappMensaje)}`
  : '';

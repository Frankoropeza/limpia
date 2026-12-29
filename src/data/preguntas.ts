export type Pregunta = { q: string; a: string };
const s = (slug: string, t: string) => `<a href="/servicios/${slug}/">${t}</a>`;

export const PORTADA: Pregunta[] = [
  { q: '¿Qué servicios de limpieza ofrecen?', a: `${s('limpieza-de-hogar', 'Casas')}, ${s('limpieza-de-oficinas', 'oficinas')}, ${s('limpieza-post-obra', 'post-obra')}, ${s('desinfeccion-de-espacios', 'desinfección')}, ${s('lavado-de-alfombras', 'alfombras')} y ${s('limpieza-de-vidrios', 'vidrios')}.` },
  { q: '¿En qué zona trabajan?', a: 'En toda la Ciudad de México y su zona metropolitana. Comparte tu colonia para confirmar la visita.' },
  { q: '¿Cuánto cuesta una limpieza?', a: 'Cada servicio tiene un precio de referencia en su página. La cotización final depende del tamaño, el estado del lugar y la frecuencia.' },
  { q: '¿La cotización tiene costo?', a: 'No. Es gratuita y sin compromiso, y se responde en menos de 2 horas.' },
  { q: '¿Llevan productos y equipo?', a: 'Sí. Se usan productos biodegradables. Si prefieres los tuyos, dilo al cotizar.' },
  { q: '¿Qué pasa si algo no quedó bien?', a: 'Si no quedas satisfecho, el equipo regresa a limpiar sin costo adicional.' },
  { q: '¿Puedo contratar una sola visita?', a: 'Sí. También hay servicios semanales, quincenales y mensuales.' },
  { q: '¿Qué datos necesitan para cotizar?', a: 'Tipo de lugar, metros aproximados, colonia, fecha y dos o tres fotos de las zonas que más te preocupan.' },
];

export const CONTACTO: Pregunta[] = [
  { q: '¿En cuánto tiempo responden?', a: 'En menos de 2 horas.' },
  { q: '¿Qué fotos conviene mandar?', a: 'Una general de cada espacio y una de cerca de manchas, sarro o polvo de obra.' },
  { q: '¿Cómo calculo los metros?', a: 'Multiplica largo por ancho de cada habitación o busca la superficie en tu contrato. Una cifra aproximada basta.' },
  { q: '¿Con cuánta anticipación agendo?', a: 'En cuanto tengas fecha. Una limpieza post-obra o de oficina necesita más coordinación que una visita a casa.' },
  { q: '¿Puedo cambiar la fecha?', a: 'Avisa lo antes posible por el mismo canal donde agendaste.' },
  { q: '¿Puedo pedir dos servicios juntos?', a: `Sí. Es común unir ${s('limpieza-de-hogar', 'limpieza de casa')} con ${s('limpieza-de-vidrios', 'limpieza de vidrios')}.` },
  { q: '¿Qué hago con las llaves o el acceso?', a: 'Acuérdalo por escrito: quién abre, a qué hora y qué áreas quedan cerradas.' },
  { q: '¿Qué reviso al terminar?', a: 'Recorre el lugar con luz, prueba pisos y vidrios desde varios ángulos y señala lo que falte en ese momento.' },
];

// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'hogar', titular: 'Tu casa, lista en una visita', apoyo: 'Tú decides qué va primero y qué no se toca.', ancla: 'Limpieza de casas', href: '/servicios/limpieza-de-hogar/', alt: 'Una persona limpia la cocina de una casa', producto: /(?:^|-)(?:bienvenida|vidrios)/ },
  { id: 'oficinas', titular: 'Limpio, sin parar la oficina', apoyo: 'El horario y el alcance se acuerdan contigo.', ancla: 'Limpieza de oficinas', href: '/servicios/limpieza-de-oficinas/', alt: 'Un trabajador limpia un escritorio de oficina', producto: /(?:^|-)(?:desinfeccion-de-espacios)/ },
  { id: 'alfombras', titular: 'La suciedad sale con el agua', apoyo: 'Primero se revisa la fibra, después se lava.', ancla: 'Lavado de alfombras', href: '/servicios/lavado-de-alfombras/', alt: 'Máquina de extracción sobre una alfombra clara', producto: /(?:^|-)(?:limpieza-de-hogar)/ },
  { id: 'vidrios', titular: 'Que entre la luz', apoyo: 'Vidrio, marco, riel y mosquitero juntos.', ancla: 'Limpieza de vidrios', href: '/servicios/limpieza-de-vidrios/', alt: 'Una persona limpia un ventanal con jalador', producto: /(?:^|-)(?:post-obra)/ },
  { id: 'desinfeccion', titular: 'Limpio y desinfectado', apoyo: 'Primero se limpia, después se desinfecta.', ancla: 'Desinfección de espacios', href: '/servicios/desinfeccion-de-espacios/', alt: 'Una persona con guantes desinfecta una manija', producto: /(?:^|-)(?:oficinas)/ },
  { id: 'obra', titular: 'El polvo de obra se va', apoyo: 'Por capas, para no rayar lo que instalaste.', ancla: 'Limpieza post-obra', href: '/servicios/limpieza-post-obra/', alt: 'Una persona aspira polvo de obra en un espacio nuevo', producto: /(?:^|-)(?:alfombras|contacto)/ },
];

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}

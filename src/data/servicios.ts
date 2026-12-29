// Nombre, precio, duración y lo que incluye cada servicio viven en src/content/servicios/*.json.
// Aquí va lo que completa su página: textos, tabla, proceso y preguntas.
import type { NombreFoto } from './fotos';
import type { Pregunta } from './preguntas';
import hogar from '../content/servicios/limpieza-hogar.json';
import oficinas from '../content/servicios/limpieza-oficinas.json';
import obra from '../content/servicios/post-obra.json';
import desinfeccion from '../content/servicios/desinfeccion.json';
import alfombras from '../content/servicios/alfombras.json';
import vidrios from '../content/servicios/vidrios.json';

type Ficha = { title: string; description: string; price?: number; frequency: string; includes: string[]; duration: string };
export type Servicio = {
  slug: string; nombre: string; texto: string; ficha: Ficha; ancla: string; foto: NombreFoto; foto2: NombreFoto;
  titulo: string; descripcion: string; h1: string; entrada: string;
  secciones: { h: string; p: string[]; li?: string[] }[];
  tabla: { titulo: string; cab: string[]; filas: string[][] };
  faq: Pregunta[];
};
export const ruta = (s: { slug: string }) => `/servicios/${s.slug}/`;
export const precio = (f: Ficha) => (f.price ? `$${f.price.toLocaleString('es-MX')}` : 'Por cotización');
export const frecuencia = (f: Ficha) => ({ unica: 'Única vez', semanal: 'Semanal', quincenal: 'Quincenal', mensual: 'Mensual' })[f.frequency] ?? f.frequency;
const a = (slug: string, t: string) => `<a href="/servicios/${slug}/">${t}</a>`;
const de = (ficha: Ficha, x: Omit<Servicio, 'nombre' | 'texto' | 'ficha'>): Servicio => ({ nombre: ficha.title, texto: ficha.description, ficha, ...x });

export const SERVICIOS: Servicio[] = [
  de(hogar, {
    slug: 'limpieza-de-hogar', ancla: 'Limpieza de casas y departamentos', foto: 'limpieza-de-hogar-cocina', foto2: 'limpieza-de-recamara-cama',
    titulo: 'Limpieza de casas · Servicio semanal en CDMX · Limpia',
    descripcion: 'Limpieza de casas y departamentos en CDMX: recámaras, baños, cocina y áreas comunes. Consulta qué incluye, cuánto dura y cómo preparar tu casa.',
    h1: 'Limpieza de casas y departamentos',
    entrada: 'Recámaras, baños, cocina y áreas comunes en una sola visita. Tú decides qué va primero y qué no se toca.',
    secciones: [
      { h: 'Cómo se ordena la visita', p: ['Se empieza por lo alto y lo seco: repisas, muebles y lámparas al alcance. Después siguen cocina y baños, que necesitan tiempo para que el producto actúe. El piso va al final, para recoger lo que cayó.', 'Si hay una habitación más urgente, dilo al inicio. Con el tiempo de una visita conviene terminar bien tres espacios que dejar seis a medias.'] },
      { h: 'Qué dejar listo antes', p: ['Recoger no es lo mismo que limpiar. Si las superficies están despejadas, el tiempo se usa en lo que de verdad lo necesita.'], li: ['Guarda documentos, joyas y medicinas.', 'Junta la ropa y los juguetes del piso.', 'Avisa si hay mascotas, alergias o superficies delicadas.', 'Deja a la mano agua, luz y acceso a la tarja.'] },
      { h: 'Visita semanal o limpieza de una vez', p: ['Una visita semanal mantiene la casa y evita que se junte sarro o grasa. Una limpieza de una sola vez pide más horas, sobre todo si la cocina o los baños llevan meses sin atenderse a fondo.'] },
    ],
    tabla: { titulo: 'Qué se atiende en cada espacio', cab: ['Espacio', 'Trabajo principal', 'Dato útil'], filas: [
      ['Cocina', 'Estufa, superficies y fregadero', 'Avisa si hay grasa vieja'], ['Baños', 'Limpieza completa', 'Di si hay sarro o moho'], ['Recámaras', 'Sacudido y tendido de camas', 'Deja las sábanas limpias a la vista'], ['Sala y comedor', 'Muebles, repisas y pisos', 'Indica las piezas delicadas'],
    ] },
    faq: [
      { q: '¿Qué incluye la limpieza de casa?', a: 'Pisos aspirados y trapeados, baños completos, cocina, sacudido de muebles y repisas, tendido de camas y vaciado de botes de basura.' },
      { q: '¿Cuánto dura una visita?', a: 'Entre 3 y 5 horas, según el tamaño de la casa y su estado.' },
      { q: '¿Tengo que estar en casa?', a: 'Conviene en la primera visita, para recorrer los espacios y acordar prioridades. Después puedes definir cómo se da el acceso.' },
      { q: '¿Los productos son seguros para mascotas?', a: 'Se usan productos biodegradables. Aun así, mantén a tu mascota en otra habitación hasta que el piso seque.' },
      { q: '¿Limpian dentro del horno o del refrigerador?', a: 'Pídelo al cotizar. No aparece en el servicio base y cambia el tiempo de la visita.' },
      { q: '¿Lavan ropa o planchan?', a: 'No forma parte de este servicio. Pregunta al cotizar si necesitas algo distinto.' },
      { q: '¿Puedo pedir una sola visita?', a: 'Sí. La frecuencia de referencia es semanal, pero puedes cotizar una limpieza única.' },
      { q: '¿También limpian vidrios?', a: `La limpieza a fondo de ventanas, marcos y rieles es otro servicio: ${a('limpieza-de-vidrios', 'limpieza de vidrios')}.` },
    ],
  }),
  de(oficinas, {
    slug: 'limpieza-de-oficinas', ancla: 'Limpieza de oficinas y espacios de trabajo', foto: 'limpieza-de-oficinas-escritorios', foto2: 'limpieza-de-areas-comunes-oficina',
    titulo: 'Limpieza de oficinas · Servicio semanal en CDMX · Limpia',
    descripcion: 'Limpieza de oficinas en CDMX: escritorios, baños, áreas comunes y vidrios interiores. Revisa qué incluye, qué horario conviene y qué datos dar al cotizar.',
    h1: 'Limpieza de oficinas y espacios de trabajo',
    entrada: 'Escritorios, baños y áreas comunes listos sin interrumpir a tu equipo. El horario y el alcance se acuerdan contigo.',
    secciones: [
      { h: 'Un horario que no estorbe', p: ['Limpiar antes de abrir o al cerrar evita mover sillas entre juntas y deja secar los pisos. Si la oficina trabaja todo el día, se puede dividir por zonas: primero salas y pasillos, después escritorios.'] },
      { h: 'Qué acordar con tu equipo', p: ['Un acuerdo sencillo evita papeles perdidos y equipos desconectados.'], li: ['Papeles en los escritorios: se limpian alrededor, no se mueven.', 'Computadoras: apagadas y sin líquidos sobre el teclado.', 'Áreas con acceso restringido y quién las abre.', 'Dónde se dejan basura y reciclaje.'] },
      { h: 'Lo que más se toca', p: ['Manijas, apagadores, controles y mesas compartidas acumulan más contacto que un escritorio personal. Por eso se atienden en cada visita, aunque a simple vista se vean limpios.'] },
    ],
    tabla: { titulo: 'Zonas de una oficina y su atención', cab: ['Zona', 'Trabajo', 'Ritmo sugerido'], filas: [
      ['Baños', 'Limpieza y desinfección', 'Cada visita'], ['Superficies de contacto', 'Desinfección', 'Cada visita'], ['Escritorios', 'Limpieza alrededor de los objetos', 'Cada visita'], ['Vidrios interiores', 'Limpieza sin marcas', 'Según el uso'],
    ] },
    faq: [
      { q: '¿Qué incluye la limpieza de oficinas?', a: 'Escritorios y estaciones de trabajo, superficies de alto contacto, alfombras y pisos, baños, áreas comunes, basura, reciclaje y vidrios interiores.' },
      { q: '¿Cuánto tarda el servicio?', a: 'Entre 2 y 4 horas, según los metros y la cantidad de baños.' },
      { q: '¿Pueden venir fuera del horario laboral?', a: 'Dilo al cotizar. El horario se acuerda según el acceso al edificio.' },
      { q: '¿Qué datos necesitan para cotizar?', a: 'Metros aproximados, número de personas y baños, tipo de piso, dirección y horario disponible.' },
      { q: '¿Mueven documentos o equipos?', a: 'Se limpia alrededor. Si quieres que se mueva algo, deja la indicación por escrito.' },
      { q: '¿Atienden consultorios y locales?', a: 'Sí, se pueden cotizar. Un consultorio puede tener requisitos sanitarios propios que debes compartir desde el inicio.' },
      { q: '¿Se puede sumar una desinfección?', a: `Sí. La ${a('desinfeccion-de-espacios', 'desinfección de espacios')} se programa aparte, normalmente una vez al mes.` },
      { q: '¿Separan la basura?', a: 'Sí, si la oficina tiene botes separados. Indica qué días recoge el servicio del edificio.' },
    ],
  }),
  de(obra, {
    slug: 'limpieza-post-obra', ancla: 'Limpieza post-obra y de remodelación', foto: 'limpieza-post-obra-polvo-piso', foto2: 'limpieza-de-banos-regadera',
    titulo: 'Limpieza post-obra · Remodelación en CDMX · Limpia',
    descripcion: 'Limpieza post-obra en CDMX: polvo fino, restos de pintura y cemento, pisos y vidrios. Cuándo agendarla, qué revisar antes y qué información enviar.',
    h1: 'Limpieza post-obra para estrenar tu espacio',
    entrada: 'El polvo de obra se mete en rieles, contactos y muebles. Se retira por capas, de lo seco a lo húmedo, para no rayar lo que acabas de instalar.',
    secciones: [
      { h: 'Cuándo agendarla', p: ['Cuando ya no quede nadie por cortar, lijar o pintar. Si falta un ajuste de carpintería, el polvo vuelve. Deja secar la pintura y las juntas el tiempo que indique quien las aplicó.'] },
      { h: 'Por qué primero en seco', p: ['El polvo de cemento con agua se convierte en pasta y se pega. Primero se aspira con filtro de alta eficiencia (HEPA), sin barrer ni sacudir, para no levantar polvo fino que se respira; después se trabajan manchas puntuales con el producto adecuado para cada material. Un ácido que quita cemento en un piso puede dañar otro.'] },
      { h: 'Qué revisar antes de la visita', p: ['Un recorrido con quien hizo la obra evita confusiones.'], li: ['Marca los rayones o golpes que ya existían.', 'Pide las instrucciones de cuidado de pisos y cubiertas.', 'Confirma que haya agua y luz.', 'Retira los escombros grandes: necesitan otro transporte.'] },
    ],
    tabla: { titulo: 'Restos de obra y cómo se tratan', cab: ['Resto', 'Dónde aparece', 'Primer paso'], filas: [
      ['Polvo fino', 'Rieles, clósets y repisas', 'Aspirar'], ['Gotas de pintura', 'Vidrios y pisos', 'Probar en una zona pequeña'], ['Restos de cemento', 'Azulejo y juntas', 'Identificar el material'], ['Pegamento de protección', 'Marcos y cancelería', 'Retirar sin raspar'],
    ] },
    faq: [
      { q: '¿Qué incluye la limpieza post-obra?', a: 'Retiro de polvo y escombro fino, pisos y azulejos, restos de pintura y cemento, vidrios y marcos, desinfección general y pulido de superficies.' },
      { q: '¿Cuánto tiempo toma?', a: 'Entre 6 y 10 horas, según el tamaño y lo que haya quedado de la obra.' },
      { q: '¿Cuánto cuesta?', a: 'Se cotiza. El precio cambia con los metros, los acabados y la cantidad de residuos. Las fotos ayudan mucho.' },
      { q: '¿Se llevan los escombros?', a: 'Se retiran escombros finos. Los costales y materiales grandes necesitan un servicio de acarreo.' },
      { q: '¿Quitan cualquier mancha?', a: 'No siempre. Una mancha que ya penetró en piedra o madera puede necesitar un especialista en ese material.' },
      { q: '¿Puedo mudarme el mismo día?', a: 'Es mejor dejar un día entre la limpieza y la mudanza, para revisar y dejar secar.' },
      { q: '¿Sirve para una remodelación pequeña?', a: 'Sí. Un baño o una cocina también dejan polvo en toda la casa; dilo para calcular el alcance.' },
      { q: '¿Limpian ventanas altas por fuera?', a: `Depende del acceso. Revisa la ${a('limpieza-de-vidrios', 'limpieza de vidrios y fachadas')} y envía una foto.` },
    ],
  }),
  de(desinfeccion, {
    slug: 'desinfeccion-de-espacios', ancla: 'Desinfección de espacios cerrados', foto: 'desinfeccion-de-espacios-manijas', foto2: 'productos-y-equipo-de-limpieza',
    titulo: 'Desinfección de espacios · Casa y oficina · Limpia',
    descripcion: 'Desinfección de espacios en casa, oficina y comercio: diferencia con limpiar, preparación del lugar, tiempo de espera y lo que incluye el servicio mensual.',
    h1: 'Desinfección de espacios en casa, oficina y comercio',
    entrada: 'Primero se limpia y después se desinfecta. Con ese orden, el producto llega a la superficie y hace su trabajo.',
    secciones: [
      { h: 'Limpiar y desinfectar no es lo mismo', p: ['Limpiar retira polvo, grasa y suciedad. Desinfectar reduce los microbios que quedan en la superficie. Si se aplica desinfectante sobre suciedad, pierde eficacia.', 'Además necesita tiempo: cada producto indica en su etiqueta cuántos minutos debe permanecer húmedo antes de secarlo.'] },
      { h: 'Cómo preparar el lugar', p: ['Durante la aplicación no debe haber personas ni mascotas.'], li: ['Guarda alimentos, utensilios y juguetes.', 'Apaga y cubre equipos delicados.', 'Avisa si alguien tiene asma o alergias.', 'Define quién abre y cuándo se vuelve a entrar.'] },
      { h: 'Qué esperar después', p: ['Una desinfección no protege para siempre: la superficie vuelve a contaminarse con el uso. Lo que mantiene el resultado es la limpieza diaria, la ventilación y el lavado de manos.'] },
    ],
    tabla: { titulo: 'Superficies y prioridad', cab: ['Superficie', 'Prioridad', 'Motivo'], filas: [
      ['Manijas y apagadores', 'Alta', 'Las toca mucha gente'], ['Baños', 'Alta', 'Humedad y uso constante'], ['Mesas compartidas', 'Media', 'Contacto y alimentos'], ['Muros y techos', 'Baja', 'Poco contacto'],
    ] },
    faq: [
      { q: '¿Qué incluye el servicio?', a: 'Nebulización, superficies de alto contacto, baños, aires acondicionados y certificado de sanitización.' },
      { q: '¿Cuánto dura?', a: 'Entre 1 y 2 horas de trabajo. Suma el tiempo de ventilación antes de volver a entrar.' },
      { q: '¿Cuándo se puede volver a entrar?', a: 'Cuando el producto haya secado y el lugar esté ventilado. El tiempo exacto depende del producto y se indica ese día.' },
      { q: '¿Elimina plagas?', a: 'No. Insectos y roedores requieren control de plagas, que es un servicio distinto.' },
      { q: '¿Daña computadoras o muebles?', a: 'Los equipos se apagan y se cubren. Señala piel, madera sin sellar o piezas delicadas antes de empezar.' },
      { q: '¿Con qué frecuencia se hace?', a: 'La referencia es mensual. Un lugar con mucho público puede necesitarla más seguido.' },
      { q: '¿Entregan comprobante?', a: 'Sí, se entrega un certificado de sanitización. Si una autoridad o tu edificio pide un formato específico, compártelo antes.' },
      { q: '¿Sustituye la limpieza diaria?', a: `No, la complementa. Para el día a día revisa la ${a('limpieza-de-oficinas', 'limpieza de oficinas')}.` },
    ],
  }),
  de(alfombras, {
    slug: 'lavado-de-alfombras', ancla: 'Lavado de alfombras y tapetes', foto: 'lavado-de-alfombras-extraccion', foto2: 'revision-de-limpieza-con-cliente',
    titulo: 'Lavado de alfombras · Inyección y extracción · Limpia',
    descripcion: 'Lavado de alfombras y tapetes por inyección y extracción: manchas, ácaros y malos olores. Qué telas revisar, cuánto tarda en secar y cómo mantenerlas.',
    h1: 'Lavado de alfombras y tapetes',
    entrada: 'La máquina inyecta agua con champú para alfombras y la extrae junto con la suciedad. Antes se revisa la fibra, porque no todas se lavan igual.',
    secciones: [
      { h: 'Primero, la fibra', p: ['Una alfombra sintética tolera bien la extracción. La lana pide menos agua y temperatura baja; el yute y la seda pueden encogerse o mancharse. Busca la etiqueta en el reverso o envía una foto de cerca.'] },
      { h: 'Manchas: cuanto antes, mejor', p: ['Absorbe el líquido con un trapo blanco, sin tallar. Tallar abre la fibra y extiende la mancha. No pongas cloro. Apunta qué se derramó y qué usaste: ese dato cambia el tratamiento.'] },
      { h: 'Secado', p: ['Después del lavado la alfombra queda húmeda, no empapada. Abre ventanas o usa un ventilador y evita pisarla. No regreses los muebles hasta que esté seca: la madera y el metal dejan marca.'] },
    ],
    tabla: { titulo: 'Tipos de alfombra y cuidado', cab: ['Fibra', 'Lavado con agua', 'Precaución'], filas: [
      ['Sintética', 'Generalmente sí', 'Probar el color'], ['Lana', 'Con poca agua', 'Temperatura baja'], ['Yute o sisal', 'Evitar', 'Se encoge y se mancha'], ['Seda', 'Evitar', 'Taller especializado'],
    ] },
    faq: [
      { q: '¿Qué incluye el lavado?', a: 'Aspirado previo, shampoo especializado, inyección y extracción, tratamiento antiácaros, manchas difíciles y cepillado final.' },
      { q: '¿Cuánto tarda?', a: 'Entre 2 y 3 horas de trabajo, más el tiempo de secado.' },
      { q: '¿En cuánto tiempo seca?', a: 'Depende de la fibra, el grosor y la ventilación. Planea no usarla el resto del día.' },
      { q: '¿Salen todas las manchas?', a: 'No todas. Las antiguas, las de tinta o las que ya se trataron con cloro pueden quedar marcadas.' },
      { q: '¿Tengo que mover los muebles?', a: 'Retira lo ligero y frágil. Avisa si hay muebles pesados para acordar qué zonas se lavan.' },
      { q: '¿Quita el olor a mascota?', a: 'Ayuda mucho cuando está en la fibra. Si llegó a la base o al piso, puede volver y conviene revisarlo.' },
      { q: '¿Cada cuánto conviene lavarla?', a: 'Depende del uso y de si hay mascotas. Aspirarla cada semana es lo que más alarga el resultado.' },
      { q: '¿Se puede combinar con otro servicio?', a: `Sí, por ejemplo con la ${a('limpieza-de-hogar', 'limpieza de casa')}. El lavado va antes de trapear.` },
    ],
  }),
  de(vidrios, {
    slug: 'limpieza-de-vidrios', ancla: 'Limpieza de vidrios, ventanas y cancelería', foto: 'limpieza-de-vidrios-ventana', foto2: 'limpieza-de-banos-regadera',
    titulo: 'Limpieza de vidrios · Ventanas y fachadas · Limpia',
    descripcion: 'Limpieza de vidrios en casas y edificios: ventanas, marcos, rieles y mosquiteros. Revisa qué incluye, qué pasa con el sarro y cómo se cotiza una fachada.',
    h1: 'Limpieza de vidrios, ventanas y cancelería',
    entrada: 'El vidrio, el marco, el riel y el mosquitero se limpian juntos. Si uno queda sucio, la siguiente lluvia lo reparte.',
    secciones: [
      { h: 'El orden evita las marcas', p: ['Primero se aspiran rieles y marcos, luego se lava el vidrio y al final se seca con jalador y paño limpio. Trabajar sin sol directo da tiempo de secar antes de que el producto se evapore.'] },
      { h: 'Sarro y manchas de agua', p: ['Las gotas duras dejan minerales. Las recientes salen con el producto correcto; las de años pueden haber marcado el vidrio, y eso ya no es suciedad sino desgaste. Se prueba en una esquina antes de trabajar toda la pieza.'] },
      { h: 'Ventanas en altura', p: ['Una ventana que no se alcanza desde el piso cambia el trabajo: hay que revisar acceso, puntos de sujeción y permisos del edificio. No te asomes ni te pares en el marco para limpiarla.'] },
    ],
    tabla: { titulo: 'Qué revisar para cotizar', cab: ['Elemento', 'Qué contar', 'Qué fotografiar'], filas: [
      ['Ventanas', 'Número y tamaño', 'Una de cada tipo'], ['Canceles de baño', 'Hojas', 'Manchas de sarro'], ['Mosquiteros', 'Piezas que se desmontan', 'Roturas'], ['Fachada', 'Niveles', 'Acceso desde la calle'],
    ] },
    faq: [
      { q: '¿Qué incluye la limpieza de vidrios?', a: 'Vidrio por dentro y por fuera, marcos, rieles, sarro y manchas de agua, repelente, mosquiteros y pulido final.' },
      { q: '¿Cuánto dura?', a: 'Entre 2 y 4 horas, según la cantidad de piezas.' },
      { q: '¿Limpian fachadas de edificios?', a: 'Sí se cotizan. Hace falta conocer los niveles, el acceso y las reglas del inmueble.' },
      { q: '¿Quitan rayones?', a: 'No. Un rayón es daño del vidrio y requiere pulido especializado o cambio.' },
      { q: '¿Cada cuánto conviene limpiar los vidrios?', a: 'La referencia es mensual. Cerca de una avenida o en temporada de lluvias puede hacer falta antes.' },
      { q: '¿Cancelan si llueve?', a: 'La parte exterior puede reprogramarse. El interior se puede hacer de cualquier modo.' },
      { q: '¿Sirve para el cancel del baño?', a: 'Sí, y es donde más se nota el sarro. Pasar un jalador después de bañarte ayuda a conservarlo.' },
      { q: '¿Se puede pedir después de una obra?', a: `Conviene pedirlo dentro de la ${a('limpieza-post-obra', 'limpieza post-obra')}, para retirar pintura y cemento sin rayar.` },
    ],
  }),
];

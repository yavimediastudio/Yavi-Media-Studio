import { PageId } from '../types';

export type InsightTopic = 'all' | 'design' | 'technology';

export interface InsightSection {
  id: string;
  heading: { es: string; en: string };
  paragraphs: { es: string[]; en: string[] };
}

export interface InsightFaqItem {
  question: { es: string; en: string };
  answer: { es: string; en: string };
}

export interface CreativeInsight {
  id: string;
  slug: string;
  topic: Exclude<InsightTopic, 'all'>;
  topicLabel: { es: string; en: string };
  accent: string;
  publishedAt: { es: string; en: string };
  publishedISO: string;
  readTime: { es: string; en: string };
  author: {
    name: string;
    role: { es: string; en: string };
  };
  seoTitle: { es: string; en: string };
  seoDescription: { es: string; en: string };
  keywords: { es: string[]; en: string[] };
  title: { es: string; en: string };
  excerpt: { es: string; en: string };
  intro: { es: string; en: string };
  sections: InsightSection[];
  takeaways: { es: string[]; en: string[] };
  faq: InsightFaqItem[];
  relatedPage: PageId;
  relatedPageLabel: { es: string; en: string };
  quoteRef: { es: string; en: string };
}

export function getInsightWordCount(article: CreativeInsight, lang: 'es' | 'en'): number {
  const parts: string[] = [
    article.title[lang],
    article.intro[lang],
    ...article.sections.flatMap((s) => [s.heading[lang], ...s.paragraphs[lang]]),
    ...article.takeaways[lang],
    ...article.faq.flatMap((f) => [f.question[lang], f.answer[lang]]),
  ];
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export const CREATIVE_INSIGHTS: CreativeInsight[] = [
  {
    id: 'fluid-identity-systems-2026',
    slug: 'sistemas-de-identidad-visual-fluidos-branding-colombia',
    topic: 'design',
    topicLabel: { es: 'Diseño & Branding', en: 'Design & Branding' },
    accent: '#00D2FF',
    publishedAt: { es: 'Nov 2026', en: 'Nov 2026' },
    publishedISO: '2026-11-18',
    readTime: { es: '6 min lectura', en: '6 min read' },
    author: {
      name: 'Javier Escobar',
      role: { es: 'Director Creativo · Yavi Media Studio', en: 'Creative Director · Yavi Media Studio' },
    },
    seoTitle: {
      es: 'Identidad Visual Fluida en 2026 | Yavi Media Studio',
      en: 'Fluid Visual Identity Systems 2026 | Yavi Media Studio',
    },
    seoDescription: {
      es: 'Descubre cómo diseñar un sistema de identidad visual fluido para marcas en Colombia: logotipos responsivos, tipografía y manuales de marca listos para escalar.',
      en: 'Learn how to build a fluid visual identity system for modern brands: responsive logo tiers, typography rules, and scalable brand guidelines.',
    },
    keywords: {
      es: [
        'diseño de identidad visual en Colombia',
        'branding en Barranquilla',
        'manual de marca empresarial',
        'logotipo responsivo',
        'sistema de identidad visual',
        'estudio creativo independiente',
      ],
      en: [
        'visual identity design Colombia',
        'fluid branding systems',
        'responsive logo architecture',
        'brand guidelines manual',
        'creative studio Barranquilla',
      ],
    },
    title: {
      es: 'Sistemas de identidad visual fluidos: por qué un logotipo estático ya no alcanza en 2026',
      en: 'Fluid visual identity systems: why a static logo is no longer enough in 2026',
    },
    excerpt: {
      es: 'Las marcas memorables hoy operan como ecosistemas adaptables: logotipos responsivos, tipografía estratégica y retículas modulares que funcionan desde un ícono móvil hasta una fachada comercial.',
      en: 'Memorable brands now operate as adaptable ecosystems: responsive logos, disciplined typography, and modular grids that perform from mobile icons to commercial storefronts.',
    },
    intro: {
      es: 'Durante décadas, contratar el diseño de marca de una empresa consistía casi exclusivamente en recibir un logotipo principal en un archivo PNG y aplicarlo de forma rígida sobre tarjetas de presentación, uniformes o avisos exteriores. Sin embargo, el comportamiento actual de los consumidores en Colombia y Latinoamérica ha transformado por completo la manera en que una marca se percibe y recuerda. Hoy, el primer contacto con tu negocio ocurre en una pantalla móvil de seis pulgadas, en un avatar circular de Instagram, en un código QR sobre la mesa de un restaurante o en los primeros dos segundos de un video vertical.',
      en: 'For decades, commissioning a brand identity meant receiving one rigid logo file and stamping it across business cards, uniforms, and signage. Today, modern audiences encounter brands first on 6-inch mobile screens, circular social avatars, restaurant QR menus, and the opening two seconds of vertical video—demanding far greater adaptability.',
    },
    sections: [
      {
        id: 'problema-logotipo-estatico',
        heading: {
          es: 'El límite del logotipo estático frente a los canales digitales',
          en: 'Why static logos break down across modern digital touchpoints',
        },
        paragraphs: {
          es: [
            'Cuando una marca depende de un único emblema cargado de detalles finos, textos secundarios diminutos o degradados complejos, pierde legibilidad de inmediato al reducirse a formatos pequeños como favicons, fotos de perfil en WhatsApp Business o marcas de agua en piezas de contenido. Ese desgaste visual transmite improvisación, incluso cuando el producto o servicio detrás de la empresa es excelente.',
            'En nuestro trabajo de branding en Barranquilla y con clientes remotos hemos comprobado que el problema rara vez es falta de creatividad: suele ser la ausencia de arquitectura de marca. Sin reglas claras sobre cómo se comporta la identidad en distintos soportes, cada diseñador, impresor o community manager termina reinterpretando colores, márgenes y tipografías, diluyendo el reconocimiento acumulado.',
          ],
          en: [
            'When a company relies on a single intricate emblem packed with tiny taglines and delicate strokes, legibility collapses the moment it shrinks to a browser favicon, WhatsApp Business avatar, or social video watermark. That visual friction quietly erodes perceived quality—even when the underlying product is top tier.',
            'Across our branding engagements in Barranquilla and internationally, the root problem is rarely a lack of ideas; it is the absence of brand architecture. Without clear behavioral rules, every print vendor, web developer, or social manager reinterprets colors and spacing until recognition fades.',
          ],
        },
      },
      {
        id: 'arquitectura-marca-responsiva',
        heading: {
          es: 'Cómo se construye un sistema de identidad visual fluido',
          en: 'How a fluid visual identity system is engineered',
        },
        paragraphs: {
          es: [
            'Un sistema de identidad fluido reemplaza el enfoque de una sola pieza por un conjunto coherente de componentes diseñados para convivir en cualquier escala. En primer lugar, se establecen al menos tres niveles de logotipo responsivo: la versión principal completa (ideal para encabezados web, propuestas comerciales y papelería), la versión compacta u horizontal (pensada para barras de navegación y empaques estrechos) y el isotipo o monograma mínimo para avatares y sellos.',
            'En segundo lugar, el sistema define una jerarquía tipográfica con personalidad propia y alto rendimiento en pantalla. Combinar una fuente de titulares con carácter junto a una tipografía de lectura clara permite que incluso una publicación sin logotipo sea reconocida al instante como parte de tu marca. A esto se suma una paleta de color calibrada con valores exactos en HEX, RGB, CMYK y Pantone, probada tanto en fondos claros como oscuros para garantizar contraste WCAG AA.',
          ],
          en: [
            'A fluid identity system replaces the single-logo mindset with a structured kit of interoperable components. First, we establish at least three responsive mark tiers: a primary lockup for proposals and signage, a compact horizontal lockup for navigation bars and packaging, and a distilled symbol or monogram built for small avatars.',
            'Second, the system locks in a distinctive typographic hierarchy engineered for both print and screen legibility. Pairing an expressive display face with a clean body font ensures even a logo-free social post remains unmistakably yours. Finally, color tokens are calibrated across HEX, RGB, CMYK, and dark/light surface pairs to maintain accessible contrast everywhere.',
          ],
        },
      },
      {
        id: 'consistencia-impreso-digital',
        heading: {
          es: 'Del entorno digital al punto físico sin perder fidelidad',
          en: 'Bridging digital screens and physical print with zero drift',
        },
        paragraphs: {
          es: [
            'Para negocios de gastronomía, consumo masivo, cosmética o servicios corporativos, la prueba real de una identidad ocurre al pasar de la pantalla al mundo físico: fachadas, cajas de empaque, menús impresos, etiquetas y uniformes. Un sistema sólido entrega archivos maestros vectoriales en formato SVG, PDF y AI junto con versiones en tinta plana blanca y negra para estampados, bordados o avisos luminosos.',
            'Cuando el manual de identidad documenta áreas de reserva, tamaños mínimos de reproducción y usos incorrectos, cualquier proveedor futuro puede producir material comercial sin distorsionar la marca. Eso ahorra costos de reimpresión, acelera lanzamientos de temporada y eleva la percepción de valor frente a la competencia local.',
          ],
          en: [
            'For hospitality venues, retail goods, cosmetics, and corporate groups, the ultimate brand stress test happens when screens meet physical materials—storefront signage, packaging boxes, printed menus, labels, and apparel. A production-ready identity delivers clean vector masters (SVG, PDF, AI) alongside pure monochrome white and black versions for embroidery, foil stamping, and backlit signs.',
            'When brand guidelines document clearspace rules, minimum scale thresholds, and do-not-use examples, every future printer or collaborator executes accurately—eliminating costly reprints and strengthening commercial trust.',
          ],
        },
      },
      {
        id: 'retorno-comercial-branding',
        heading: {
          es: 'Impacto directo en posicionamiento, SEO de marca y cierre de ventas',
          en: 'Direct impact on positioning, brand search, and sales conversion',
        },
        paragraphs: {
          es: [
            'Invertir en un sistema de identidad visual profesional no es un gasto cosmético; es infraestructura comercial. Las empresas con comunicación visual coherente generan mayor recordación espontánea, aumentan las búsquedas directas por nombre de marca en Google y justifican precios más saludables sin tener que competir únicamente por descuentos.',
            'Si tu negocio está creciendo, lanzando una nueva línea de productos o renovando su presencia web, auditar hoy tu identidad visual es el paso más rentable antes de invertir presupuesto en pauta publicitaria. Una marca sólida multiplica el retorno de cada campaña.',
          ],
          en: [
            'Investing in professional visual identity is commercial infrastructure, not decoration. Cohesive brands build faster recall, earn higher branded search volume on Google, and defend healthier margins without racing competitors to the bottom on price.',
            'Before scaling paid ad spend or launching a new product line, auditing and systematizing your visual identity ensures every marketing dollar compounds lasting brand equity.',
          ],
        },
      },
    ],
    takeaways: {
      es: [
        'Construye 3 niveles de marca responsiva: logotipo completo, versión compacta e isotipo mínimo.',
        'Define tipografías, retículas y contrastes para modo oscuro y claro antes de crear campañas.',
        'Exige siempre archivos maestros vectoriales (AI, SVG, PDF) y versiones en blanco y negro puro.',
        'Documenta las reglas en un manual práctico que cualquier proveedor o colaborador pueda seguir.',
      ],
      en: [
        'Design 3 responsive logo tiers: primary lockup, compact horizontal mark, and micro-symbol.',
        'Standardize typography, grid spacing, and dark/light contrast before launching ad campaigns.',
        'Always secure vector master files (AI, SVG, PDF) plus pure white and black monochrome versions.',
        'Document practical usage rules so printers, social managers, and developers stay aligned.',
      ],
    },
    faq: [
      {
        question: {
          es: '¿Qué incluye una identidad visual profesional para una empresa en Colombia?',
          en: 'What should a professional visual identity package include?',
        },
        answer: {
          es: 'Debe incluir logotipo principal y versiones responsivas, paleta cromática digital e impresa (RGB/CMYK), sistema tipográfico, archivos maestros editables (AI, SVG, PDF, PNG) y un manual de uso práctico para redes, web e impresión.',
          en: 'It should deliver a primary logo plus responsive variants, digital and print color specs (RGB/CMYK), typography hierarchy, editable vector masters (AI, SVG, PDF, PNG), and practical usage guidelines.',
        },
      },
      {
        question: {
          es: '¿Cuándo conviene rediseñar la identidad de mi marca?',
          en: 'When is the right time to refresh an existing brand identity?',
        },
        answer: {
          es: 'Es recomendable cuando tu logotipo pierde legibilidad en celular, tu imagen ya no refleja la calidad actual de tus servicios o vas a abrir nuevos canales digitales, empaques o sedes físicas.',
          en: 'Refresh your brand when your mark breaks down on mobile screens, no longer reflects your current service caliber, or ahead of launching new packaging, web platforms, or locations.',
        },
      },
    ],
    relatedPage: 'services',
    relatedPageLabel: {
      es: 'Explorar tarifas de Identidad Visual en COP',
      en: 'Explore Visual Identity rates in COP',
    },
    quoteRef: {
      es: 'Consultoría de Identidad Visual (Blog: Sistemas fluidos 2026)',
      en: 'Visual Identity Consultation (Blog: Fluid systems 2026)',
    },
  },
  {
    id: 'interactive-digital-menus-conversion',
    slug: 'menus-digitales-interactivos-diseno-web-restaurantes-conversion',
    topic: 'technology',
    topicLabel: { es: 'Tecnología & UX', en: 'Technology & UX' },
    accent: '#FFB800',
    publishedAt: { es: 'Oct 2026', en: 'Oct 2026' },
    publishedISO: '2026-10-24',
    readTime: { es: '6 min lectura', en: '6 min read' },
    author: {
      name: 'Javier Escobar',
      role: { es: 'Director Creativo · Yavi Media Studio', en: 'Creative Director · Yavi Media Studio' },
    },
    seoTitle: {
      es: 'Menús Digitales y Diseño Web que Venden Más | Yavi Studio',
      en: 'Interactive Digital Menus & Web UX for Conversion | Yavi',
    },
    seoDescription: {
      es: 'Aprende cómo los menús digitales interactivos y el diseño web rápido aumentan el ticket promedio en restaurantes y negocios en Barranquilla y Colombia.',
      en: 'Discover how fast interactive digital menus and mobile-first web design lift average order value and bookings for restaurants and commercial brands.',
    },
    keywords: {
      es: [
        'menús digitales para restaurantes',
        'diseño de carta digital QR',
        'diseño web en Barranquilla',
        'experiencia de usuario gastronomía',
        'aumentar ticket promedio restaurante',
        'landing page comercial Colombia',
      ],
      en: [
        'interactive digital menus for restaurants',
        'QR menu design UX',
        'hospitality web design Colombia',
        'increase restaurant average ticket',
        'high conversion landing page',
      ],
    },
    title: {
      es: 'Menús digitales interactivos y diseño web rápido: cómo elevar la conversión y el ticket promedio',
      en: 'Interactive digital menus and fast web UX: how to raise conversion and average order value',
    },
    excerpt: {
      es: 'Velocidad de carga móvil, fotografía gastronómica dirigida y jerarquía visual escaneable: claves prácticas de UX para transformar visitas desde QR o Google en pedidos y reservas reales.',
      en: 'Sub-2-second mobile speed, art-directed photography, and scannable hierarchy: practical UX principles that convert QR scans and Google visits into real orders and bookings.',
    },
    intro: {
      es: 'En el sector gastronómico y de servicios comerciales, el menú digital y la página web son mucho más que un catálogo informativo: son el vendedor silencioso más importante del negocio. Sin embargo, todavía es común escanear un código QR en un restaurante o abrir una web desde Instagram y encontrarse con un archivo PDF de 40 megabytes que tarda diez segundos en descargar, obliga a hacer zoom constante en el celular y oculta los platos o servicios más rentables entre bloques densos de texto.',
      en: 'Across hospitality and commercial services, your digital menu and website act as your highest-leverage salesperson. Yet far too many QR scans and Instagram clicks still lead to bloated 40MB PDFs that take ten seconds to load, require constant pinching to read, and bury flagship dishes or offers inside dense walls of text.',
    },
    sections: [
      {
        id: 'velocidad-y-experiencia-movil',
        heading: {
          es: 'Velocidad móvil y carga diferida: cada segundo cuenta para el cliente y para Google',
          en: 'Mobile speed and lazy loading: every second matters to customers and Google',
        },
        paragraphs: {
          es: [
            'Más del 85% de los usuarios que consultan un restaurante, bar o estudio de servicios en Colombia navegan desde datos móviles. Cuando una interfaz demora más de tres segundos en mostrar contenido útil, la tasa de abandono se dispara y Google penaliza la visibilidad orgánica en búsquedas locales como "restaurantes cerca de mí" o "mejores parrillas en Barranquilla".',
            'Aplicar técnicas de optimización real —como imágenes comprimidas de alta nitidez, carga diferida (lazy loading), decodificación asíncrona y tipografía legible sin zoom— convierte la navegación en una experiencia instantánea. Un cliente que recorre tu oferta sin fricción permanece más tiempo, descubre entradas, bebidas o complementos y toma decisiones de compra con mayor confianza.',
          ],
          en: [
            'Over 85% of local diners and service buyers browse on cellular connections. When a menu or landing page stalls beyond three seconds, bounce rates surge and local Google rankings suffer.',
            'Real front-end optimization—crisp compressed photography, native lazy loading, asynchronous decoding, and zero-pinch mobile typography—turns browsing into an effortless experience that keeps guests exploring appetizers, pairings, and high-margin signatures.',
          ],
        },
      },
      {
        id: 'ingenieria-de-menu-visual',
        heading: {
          es: 'Ingeniería visual de menú: guiar la mirada hacia los productos estrella',
          en: 'Visual menu engineering: guiding attention toward flagship items',
        },
        paragraphs: {
          es: [
            'En proyectos editoriales y digitales como la renovación de menús gastronómicos de alto volumen, el diseño nunca es arbitrario. La arquitectura de información agrupa categorías de forma lógica, utiliza precios alineados con numerales tabulares y reserva el peso fotográfico para los platos insignia, maridajes y postres que impulsan el margen del negocio.',
            'Descripciones breves y sensoriales —evitando párrafos interminables— junto con indicadores claros de porciones o recomendaciones del chef ayudan al comensal a decidir rápido. El resultado medible es doble: mesas más satisfechas y un incremento sostenido en pedidos de entradas, cócteles y platos especiales.',
          ],
          en: [
            'In high-volume hospitality redesigns, visual placement is never accidental. Thoughtful information architecture groups categories logically, aligns pricing cleanly with tabular numerals, and reserves hero photography for signature plates, pairings, and desserts that drive margin.',
            'Concise sensory descriptions paired with subtle chef highlights help guests decide effortlessly—lifting both table satisfaction and attachment rates on drinks, starters, and specials.',
          ],
        },
      },
      {
        id: 'seo-local-y-conversion-directa',
        heading: {
          es: 'Conexión entre diseño web, SEO local y cierre inmediato por WhatsApp',
          en: 'Connecting web UX, local SEO, and direct WhatsApp conversion',
        },
        paragraphs: {
          es: [
            'Una página web o carta digital bien estructurada también trabaja para tu posicionamiento orgánico. Incluir textos reales seleccionables (en lugar de subir todo como imágenes sin etiqueta alt), encabezados semánticos H1 y H2, horarios actualizados y enlaces directos a WhatsApp o reservas permite que los buscadores entiendan exactamente qué ofreces y en qué ciudad operas.',
            'Eliminar pasos innecesarios en la conversión —por ejemplo, permitir que el cliente reserve mesa o cotice un servicio con un mensaje prellenado en un solo clic— reduce drásticamente la pérdida de clientes interesados que normalmente abandonan formularios largos.',
          ],
          en: [
            'A properly structured web experience compounds organic discovery too. Real selectable text, descriptive image alt attributes, semantic H1/H2 headings, clear operating hours, and direct WhatsApp booking links help search engines index your offerings accurately.',
            'Removing friction at the point of action—letting visitors book a table or request a pre-filled quote in one tap—recovers high-intent leads that typically drop off inside long forms.',
          ],
        },
      },
      {
        id: 'mantenimiento-agil-temporadas',
        heading: {
          es: 'Actualización ágil para temporadas, promociones y cambios de precios',
          en: 'Agile updates for seasonal launches and pricing changes',
        },
        paragraphs: {
          es: [
            'Otra gran ventaja de los ecosistemas digitales bien construidos es la agilidad operativa. Cuando llega una fecha comercial clave como Día de la Madre, festivales gastronómicos o renovación de tarifas, actualizar el menú digital o la landing page toma horas en lugar de esperar semanas de impresión.',
            'Combinar una pieza impresa atemporal con un menú digital interactivo y un sitio web optimizado crea la fórmula más rentable para restaurantes y empresas de servicios en 2026.',
          ],
          en: [
            'Well-architected digital systems also unlock operational agility. Ahead of Mother’s Day, food festivals, or seasonal price updates, refreshing an interactive menu or landing page takes hours instead of waiting weeks for new print runs.',
            'Pairing timeless physical print pieces with a fast interactive digital menu and SEO-ready website is the highest-return formula for hospitality and commercial brands in 2026.',
          ],
        },
      },
    ],
    takeaways: {
      es: [
        'Optimiza fotografías y activa carga diferida (lazy loading) para abrir en menos de 2 segundos.',
        'Usa texto real, etiquetas alt descriptivas y jerarquía clara para posicionarte en Google local.',
        'Destaca tus platos o servicios de mayor margen con dirección fotográfica intencional.',
        'Conecta cada sección clave con un botón directo a WhatsApp, reserva o cotización.',
      ],
      en: [
        'Compress photography and enable native lazy loading to stay under 2-second mobile load times.',
        'Use real HTML text, descriptive alt attributes, and semantic headings to boost local Google SEO.',
        'Reserve hero photography for your highest-margin dishes or flagship service tiers.',
        'Link every key section directly to one-click WhatsApp, booking, or quotation flows.',
      ],
    },
    faq: [
      {
        question: {
          es: '¿Es mejor un menú digital interactivo que un PDF tradicional en QR?',
          en: 'Is an interactive digital menu better than a standard PDF behind a QR code?',
        },
        answer: {
          es: 'Un visor interactivo optimizado o página web carga mucho más rápido en datos móviles, evita zoom incómodo, permite indexación en Google (SEO) y facilita actualizar precios o platos de temporada al instante.',
          en: 'An optimized interactive viewer or web menu loads significantly faster on cellular data, eliminates awkward pinching, gets indexed by Google for local SEO, and updates effortlessly.',
        },
      },
      {
        question: {
          es: '¿Cuánto tiempo toma diseñar una landing page o menú digital profesional?',
          en: 'How long does it take to design a professional landing page or digital menu?',
        },
        answer: {
          es: 'Dependiendo del volumen de secciones y material fotográfico, un menú digital editorial o landing page comercial suele entregarse entre 5 y 12 días hábiles con 2 rondas de ajuste incluidas.',
          en: 'Depending on content volume and photography readiness, a commercial landing page or editorial digital menu typically ships within 5 to 12 business days including 2 revision rounds.',
        },
      },
    ],
    relatedPage: 'portfolio',
    relatedPageLabel: {
      es: 'Ver caso real: Menú Digital Buffalo Grill',
      en: 'View live case study: Buffalo Grill Digital Menu',
    },
    quoteRef: {
      es: 'Diseño Web o Menú Digital Interactivo (Blog: Conversión UX)',
      en: 'Web Design or Interactive Digital Menu (Blog: UX Conversion)',
    },
  },
  {
    id: 'editorial-restraint-in-crowded-feeds',
    slug: 'diseno-editorial-espacio-negativo-diferenciacion-redes-sociales',
    topic: 'design',
    topicLabel: { es: 'Dirección de Arte', en: 'Art Direction' },
    accent: '#FF3D68',
    publishedAt: { es: 'Sep 2026', en: 'Sep 2026' },
    publishedISO: '2026-09-15',
    readTime: { es: '5 min lectura', en: '5 min read' },
    author: {
      name: 'Javier Escobar',
      role: { es: 'Director Creativo · Yavi Media Studio', en: 'Creative Director · Yavi Media Studio' },
    },
    seoTitle: {
      es: 'Diseño Editorial y Dirección de Arte en Redes | Yavi Studio',
      en: 'Editorial Design & Art Direction for Social Feeds | Yavi',
    },
    seoDescription: {
      es: 'Cómo el diseño editorial, el espacio negativo y la tipografía cuidada diferencian tu marca en Instagram y campañas digitales frente a plantillas saturadas.',
      en: 'How editorial discipline, negative space, and intentional typography make brands stand out on Instagram and ad campaigns against generic template fatigue.',
    },
    keywords: {
      es: [
        'diseño gráfico para redes sociales',
        'dirección de arte en Barranquilla',
        'diseño editorial comercial',
        'diferenciación visual de marca',
        'contenido profesional Instagram',
        'estética de marca premium',
      ],
      en: [
        'social media graphic design',
        'editorial art direction',
        'negative space typography',
        'premium brand positioning',
        'commercial campaign design',
      ],
    },
    title: {
      es: 'Espacio negativo y precisión tipográfica: cómo diferenciar tu marca frente a la saturación de plantillas',
      en: 'Negative space and typographic precision: standing out against template fatigue',
    },
    excerpt: {
      es: 'Cuando todo tu sector publica piezas idénticas hechas con plantillas genéricas, la pausa visual, la dirección fotográfica y el rigor editorial elevan de inmediato la percepción de valor de tu marca.',
      en: 'When an entire category publishes identical template graphics, visual restraint, art-directed photography, and editorial rigor immediately elevate perceived brand value.',
    },
    intro: {
      es: 'Abre Instagram, LinkedIn o TikTok durante treinta segundos y notarás un patrón evidente: decenas de negocios distintos utilizan exactamente las mismas plantillas, las mismas tipografías decorativas y los mismos fondos recargados de stickers, sombras artificiales y textos apretados. Lejos de ahorrar tiempo, esa uniformidad genera "ceguera de feed": el usuario desliza sin detenerse porque todo se ve igual y nada transmite autoridad.',
      en: 'Scroll through Instagram or LinkedIn for thirty seconds and a clear pattern emerges: dozens of unrelated businesses recycle identical templates, cluttered overlays, and cramped text blocks. Rather than saving money, that sameness triggers feed blindness—audiences swipe past because nothing signals real craft.',
    },
    sections: [
      {
        id: 'psicologia-espacio-negativo',
        heading: {
          es: 'Por qué el espacio negativo comunica confianza y mayor valor percibido',
          en: 'Why negative space signals authority and higher perceived value',
        },
        paragraphs: {
          es: [
            'En diseño editorial y dirección de arte, el espacio vacío nunca es espacio desperdiciado: es el marco que obliga al ojo humano a detenerse sobre el mensaje principal. Las marcas líderes en cosmética, gastronomía premium, arquitectura y tecnología aplican una regla simple: menos elementos compitiendo en pantalla significan mayor claridad y mayor estatus percibido.',
            'Cuando una pieza gráfica comercial intenta gritar cinco promociones, tres teléfonos y cuatro sellos visuales al mismo tiempo, el cerebro del espectador interpreta saturación y urgencia barata. Al contrario, una composición limpia con un titular preciso, fotografía bien iluminada y aire alrededor logra que el mensaje se lea completo en menos de un segundo.',
          ],
          en: [
            'In editorial art direction, empty space is never wasted space—it is the frame that draws human attention directly onto your core message. Leading brands across beauty, hospitality, architecture, and technology share one discipline: fewer competing elements create higher clarity and higher perceived worth.',
            'When a promotional graphic shouts five discounts, three phone numbers, and four badges simultaneously, viewers register visual noise. A disciplined layout with one sharp headline, well-lit photography, and generous breathing room lands its message in under a second.',
          ],
        },
      },
      {
        id: 'reticula-y-ritmo-editorial',
        heading: {
          es: 'Retículas consistentes entre redes sociales, catálogos y sitio web',
          en: 'Consistent grids across social feeds, brochures, and websites',
        },
        paragraphs: {
          es: [
            'La verdadera elegancia visual nace del orden estructural. Trabajar sobre retículas definidas —márgenes constantes, alineaciones firmes y proporciones coherentes entre titular, subtítulo y llamado a la acción— transforma un perfil de redes sociales en una revista curada de tu marca.',
            'Además, cuando esa misma lógica editorial se extiende a tu brochure comercial en PDF, tu menú y tu página web, el cliente experimenta continuidad absoluta desde que ve tu primer anuncio hasta que solicita una cotización. Esa coherencia reduce la fricción de confianza y acelera el cierre comercial.',
          ],
          en: [
            'True visual poise comes from structural order. Working on consistent grids—steady margins, deliberate alignment, and balanced type ratios between headline, body, and CTA—turns a social feed into a curated brand publication.',
            'Extending that exact editorial rhythm into your PDF services brochure, product catalog, and website gives prospective clients seamless continuity from first ad impression to signed proposal.',
          ],
        },
      },
      {
        id: 'fotografia-y-contraste-intencional',
        heading: {
          es: 'Dirección fotográfica y tipografía como protagonistas',
          en: 'Letting art-directed photography and typography lead',
        },
        paragraphs: {
          es: [
            'Uno de los errores más costosos en publicidad digital es intentar "arreglar" una fotografía plana agregando filtros saturados, bordes brillantes o íconos decorativos encima. La solución profesional es exactamente la opuesta: cuidar el encuadre, la iluminación, el color real del producto y dejar que la tipografía acompañe con contraste limpio.',
            'Ya sea en una campaña de cosmética de temporada, el lanzamiento de un nuevo producto gastronómico o la presentación de servicios B2B, una sola imagen potente bien compuesta siempre supera en retención y clics a un collage abarrotado.',
          ],
          en: [
            'One of the costliest mistakes in digital campaigns is trying to rescue flat photography with heavy filters, glowing borders, or decorative stickers. The studio approach flips that script: invest in lighting, framing, and true product color, then pair it with crisp, high-contrast typography.',
            'Whether launching a seasonal beauty collection, a signature menu item, or a B2B offer, one composed hero visual consistently outperforms cluttered collages in retention and click-through rate.',
          ],
        },
      },
    ],
    takeaways: {
      es: [
        'Define un solo protagonista visual por pieza: producto, titular o fotografía.',
        'Reemplaza adornos y sellos innecesarios por márgenes generosos y contraste tipográfico limpio.',
        'Mantén la misma retícula y tono visual en Instagram, brochure comercial y sitio web.',
        'Prioriza lectura rápida en 1 segundo para detener el scroll en dispositivos móviles.',
      ],
      en: [
        'Assign a single focal anchor per asset: product, headline, or editorial photo.',
        'Trade decorative stickers for generous margins and clean typographic contrast.',
        'Unify grids and visual tone across Instagram, brochures, and your main website.',
        'Optimize every composition for 1-second mobile scannability to stop the scroll.',
      ],
    },
    faq: [
      {
        question: {
          es: '¿El diseño minimalista o editorial también funciona para vender promociones?',
          en: 'Does editorial restraint still work for promotional sales campaigns?',
        },
        answer: {
          es: 'Sí, y suele convertir mejor. Al eliminar ruido visual, el beneficio principal, el precio o el llamado a la acción se leen al instante y generan mayor credibilidad que un anuncio saturado.',
          en: 'Yes—and it often converts better. Removing visual noise makes your headline offer, price, and call-to-action instantly legible while preserving brand trust.',
        },
      },
      {
        question: {
          es: '¿Puedo contratar diseño mensual para redes sociales con dirección de arte?',
          en: 'Can I book monthly social media design with cohesive art direction?',
        },
        answer: {
          es: 'Sí. En Yavi Media Studio ofrecemos planes mensuales en COP desde $300.000 diseñados a la medida de tu identidad visual, sin plantillas genéricas recicladas.',
          en: 'Yes. Yavi Media Studio offers tailored monthly social media plans in COP built specifically around your brand identity—never recycled generic templates.',
        },
      },
    ],
    relatedPage: 'services',
    relatedPageLabel: {
      es: 'Ver planes de Diseño Gráfico y Redes Sociales',
      en: 'View Graphic Design & Social Media plans',
    },
    quoteRef: {
      es: 'Dirección de Arte y Redes Sociales (Blog: Diseño editorial)',
      en: 'Art Direction & Social Media (Blog: Editorial restraint)',
    },
  },
  {
    id: 'ai-assisted-workflows-human-direction',
    slug: 'inteligencia-artificial-direccion-creativa-humana-diseno-profesional',
    topic: 'technology',
    topicLabel: { es: 'Tecnología Creativa', en: 'Creative Tech' },
    accent: '#8B5CF6',
    publishedAt: { es: 'Ago 2026', en: 'Aug 2026' },
    publishedISO: '2026-08-29',
    readTime: { es: '6 min lectura', en: '6 min read' },
    author: {
      name: 'Javier Escobar',
      role: { es: 'Director Creativo · Yavi Media Studio', en: 'Creative Director · Yavi Media Studio' },
    },
    seoTitle: {
      es: 'IA y Dirección Creativa Humana en Diseño | Yavi Media Studio',
      en: 'AI Workflows & Human Art Direction in Design | Yavi Studio',
    },
    seoDescription: {
      es: 'Cómo combinar herramientas de inteligencia artificial con dirección de arte humana para crear marcas originales, web moderna y archivos listos para imprenta.',
      en: 'How to pair modern AI workflows with senior human art direction to produce original brands, fast websites, and print-ready commercial files.',
    },
    keywords: {
      es: [
        'inteligencia artificial y diseño gráfico',
        'dirección creativa humana',
        'diseño web moderno Colombia',
        'producción visual profesional',
        'archivos vectoriales para imprenta',
        'estudio creativo tecnología',
      ],
      en: [
        'AI and graphic design workflow',
        'human art direction studio',
        'modern web development Colombia',
        'print-ready vector master files',
        'creative technology agency',
      ],
    },
    title: {
      es: 'Flujos asistidos por inteligencia artificial con criterio humano en la dirección creativa',
      en: 'AI-assisted creative workflows guided by human art direction',
    },
    excerpt: {
      es: 'La tecnología moderna acelera exploración de conceptos, pruebas de luz y desarrollo web, pero el criterio estratégico, el rigor tipográfico y la producción técnica siguen marcando la diferencia.',
      en: 'Modern tools accelerate concept exploration, lighting studies, and web prototyping—yet strategic taste, typographic rigor, and production mastery still define enduring brands.',
    },
    intro: {
      es: 'En los últimos años, las herramientas de inteligencia artificial y las plataformas modernas de desarrollo web han cambiado radicalmente el ritmo de la industria creativa. Hoy es posible visualizar conceptos de iluminación, probar escenarios de empaque o levantar prototipos interactivos en una fracción del tiempo que antes tomaba semanas. Sin embargo, esa misma facilidad ha creado una trampa frecuente para muchas marcas: confundir velocidad de generación con calidad estratégica y técnica.',
      en: 'Over the past few years, generative AI tools and modern web frameworks have transformed studio production speed. Concepts, lighting moods, and interactive prototypes that once took weeks can now be explored in hours. Yet that accessibility also creates a common trap: mistaking fast generation for real strategic and technical craft.',
    },
    sections: [
      {
        id: 'donde-acelera-la-tecnologia',
        heading: {
          es: 'Dónde aporta valor real la tecnología en un estudio creativo',
          en: 'Where modern technology creates genuine leverage inside a studio',
        },
        paragraphs: {
          es: [
            'Bien integrada, la tecnología funciona como un acelerador de exploración. Permite validar direcciones de arte antes de producir una sesión fotográfica costosa, construir arquitecturas web responsivas con mejor rendimiento SEO y simular acabados de materiales —metal, madera, vidrio o empaques— para que el cliente tome decisiones informadas desde etapas tempranas.',
            'En desarrollo web moderno, frameworks ágiles combinados con buenas prácticas de accesibilidad y SEO técnico hacen posible entregar sitios rápidos, seguros y fáciles de mantener con inversiones mucho más racionales para pymes, restaurantes y emprendedores en Colombia.',
          ],
          en: [
            'Used intentionally, modern technology acts as an exploration accelerator. It lets teams validate lighting moods before booking expensive shoots, ship faster accessible web architectures, and preview physical finishes—metal, walnut, glass, packaging—so clients make confident decisions early.',
            'In web production, agile modern stacks paired with disciplined technical SEO make fast, maintainable websites far more attainable for growing companies, restaurants, and founders.',
          ],
        },
      },
      {
        id: 'riesgos-delegar-marca-automatizacion',
        heading: {
          es: 'Los riesgos ocultos de delegar tu identidad completa a resultados automáticos',
          en: 'The hidden risks of outsourcing brand identity to automated outputs',
        },
        paragraphs: {
          es: [
            'Cuando una empresa intenta resolver su logotipo o campaña únicamente con generadores automáticos, aparecen cuatro problemas críticos en producción real: trazos vectoriales sucios imposibles de cortar en vinilo o bordar, tipografías deformadas sin licencia comercial clara, inconsistencia entre una pieza y la siguiente, y una estética genérica que se parece a cientos de otros negocios.',
            'Además, la propiedad intelectual y la diferenciación competitiva exigen autoría real. Un cliente no paga por "una imagen bonita" aislada; invierte en un sistema coherente que represente su promesa comercial, funcione en imprenta CMYK y construya confianza a lo largo de los años.',
          ],
          en: [
            'When businesses try to build logos or campaigns purely from automated prompts, four production failures emerge quickly: messy geometry unfit for vinyl cutting or embroidery, distorted unlicensed lettering, visual drift across assets, and generic styling indistinguishable from competitors.',
            'Brand equity and commercial differentiation still require real authorship. Clients are not buying an isolated graphic—they are investing in a cohesive system that holds up in CMYK print and compounds trust over years.',
          ],
        },
      },
      {
        id: 'modelo-hibrido-yavi',
        heading: {
          es: 'El modelo híbrido: agilidad tecnológica bajo dirección de arte humana',
          en: 'The hybrid studio model: technological agility under human creative direction',
        },
        paragraphs: {
          es: [
            'En Yavi Media Studio adoptamos un enfoque práctico y transparente: aprovechamos las herramientas digitales más avanzadas para acelerar investigación, prototipado y despliegue web, pero cada decisión de concepto, geometría de marca, kerning tipográfico, color y entrega final pasa por dirección creativa humana directa.',
            'Así garantizamos lo que realmente importa al cliente: tiempos de respuesta ágiles, precios claros en pesos colombianos y entregables impecables listos para vender tanto en pantallas como en impresión comercial.',
          ],
          en: [
            'At Yavi Media Studio we run a practical hybrid model: we leverage cutting-edge digital tools to accelerate research, prototyping, and web engineering, while every concept, vector curve, typographic spacing choice, color calibration, and master deliverable is crafted under direct human creative direction.',
            'The payoff for clients is tangible: agile turnaround, transparent COP pricing, and crisp production-ready deliverables built to perform across screens and commercial print.',
          ],
        },
      },
    ],
    takeaways: {
      es: [
        'Usa la tecnología para explorar conceptos y acelerar prototipos, nunca para reemplazar la estrategia.',
        'Verifica siempre geometría vectorial limpia, licencias tipográficas y perfiles de color CMYK/RGB.',
        'Combina desarrollo web moderno con dirección de arte humana para lograr velocidad y originalidad.',
        'Asegúrate de recibir archivos maestros editables y garantía técnica sobre cada entrega.',
      ],
      en: [
        'Use AI and modern tools to speed up prototyping, never as a shortcut around brand strategy.',
        'Always verify clean vector geometry, font licensing, and calibrated RGB/CMYK color profiles.',
        'Pair modern web frameworks with human art direction for both speed and unmistakable originality.',
        'Require editable master files and a clear post-delivery technical warranty.',
      ],
    },
    faq: [
      {
        question: {
          es: '¿Los archivos que entrega el estudio están listos para imprenta y uso comercial?',
          en: 'Are studio deliverables verified for both commercial print and digital use?',
        },
        answer: {
          es: 'Sí. Cada proyecto de identidad y diseño gráfico se entrega en formatos vectoriales y de alta resolución calibrados para impresión profesional y entornos digitales, con garantía técnica oficial de 5 días hábiles.',
          en: 'Yes. Every identity and graphic project ships with calibrated vector and high-resolution master files ready for commercial printing and digital channels, backed by our official 5-day warranty.',
        },
      },
      {
        question: {
          es: '¿Cómo ayuda la tecnología moderna a mejorar el SEO de mi sitio web?',
          en: 'How does modern web engineering improve my Google SEO rankings?',
        },
        answer: {
          es: 'Permite construir páginas ligeras, con tiempos de carga rápidos, arquitectura semántica limpia, metadatos OpenGraph y datos estructurados Schema.org que Google interpreta con precisión.',
          en: 'It enables lightweight pages with fast load speeds, semantic HTML structure, descriptive alt text, OpenGraph metadata, and Schema.org structured data that search engines index accurately.',
        },
      },
    ],
    relatedPage: 'process',
    relatedPageLabel: {
      es: 'Conocer nuestra metodología en 7 pasos',
      en: 'Explore our 7-step studio workflow',
    },
    quoteRef: {
      es: 'Consultoría de Diseño y Tecnología Creativa (Blog: IA + Dirección Humana)',
      en: 'Design & Creative Tech Consultation (Blog: AI + Human Direction)',
    },
  },
  {
    id: 'branding-web-pricing-guide-colombia-2026',
    slug: 'cuanto-cuesta-identidad-visual-diseno-web-colombia-2026',
    topic: 'design',
    topicLabel: { es: 'Estrategia & Inversión', en: 'Strategy & Investment' },
    accent: '#00D2FF',
    publishedAt: { es: 'Nov 2026', en: 'Nov 2026' },
    publishedISO: '2026-11-26',
    readTime: { es: '6 min lectura', en: '6 min read' },
    author: {
      name: 'Javier Escobar',
      role: { es: 'Director Creativo · Yavi Media Studio', en: 'Creative Director · Yavi Media Studio' },
    },
    seoTitle: {
      es: 'Precios de Identidad Visual y Diseño Web en Colombia 2026',
      en: 'Visual Identity & Web Design Pricing Guide Colombia 2026',
    },
    seoDescription: {
      es: 'Guía transparente en COP: cuánto cuesta diseñar un logotipo, identidad visual, redes sociales o página web en Barranquilla y Colombia, y qué debe incluir.',
      en: 'Transparent COP pricing guide: what professional visual identity, social media design, and commercial web pages cost in Colombia—and what must be included.',
    },
    keywords: {
      es: [
        'cuánto cuesta una identidad visual en Colombia',
        'precios diseño gráfico Barranquilla 2026',
        'cuánto cuesta una página web en Colombia',
        'tarifas diseño gráfico COP',
        'cotizar branding Barranquilla',
        'presupuesto diseño web comercial',
      ],
      en: [
        'visual identity cost Colombia COP',
        'graphic design rates Barranquilla 2026',
        'commercial landing page pricing Colombia',
        'branding budget guide',
        'transparent design studio rates',
      ],
    },
    title: {
      es: 'Cuánto cuesta diseñar la identidad visual y la página web de tu negocio en Colombia en 2026',
      en: 'What professional visual identity and web design cost in Colombia in 2026',
    },
    excerpt: {
      es: 'Guía práctica en pesos colombianos (COP) para planificar tu inversión en diseño gráfico, branding, redes sociales y desarrollo web sin costos ocultos ni sorpresas en los entregables.',
      en: 'A practical Colombian Pesos (COP) investment guide for planning graphic design, branding, social media, and commercial web projects with zero hidden fees.',
    },
    intro: {
      es: 'Una de las preguntas más frecuentes que recibimos de emprendedores, restaurantes y empresas en Barranquilla y toda Colombia es cuánto deben presupuestar realmente para profesionalizar su marca y su presencia web. En el mercado existen desde ofertas informales sospechosamente económicas hasta cotizaciones de grandes agencias con costos administrativos elevados. Entender qué determina el precio —y qué entregables debes exigir— te permite invertir con criterio y proteger tu presupuesto.',
      en: 'One of the most common questions founders, restaurants, and companies ask is how much they should realistically budget to professionalize their brand and website. Between suspiciously cheap informal offers and bloated traditional agency retainers, understanding what drives pricing—and which deliverables to require—protects your investment.',
    },
    sections: [
      {
        id: 'rangos-referencia-cop-2026',
        heading: {
          es: 'Rangos de referencia transparentes en pesos colombianos (COP)',
          en: 'Transparent reference ranges in Colombian Pesos (COP)',
        },
        paragraphs: {
          es: [
            'En un estudio creativo independiente con estructura ligera —donde trabajas directamente con el director creativo sin pagar capas burocráticas— la inversión se concentra 100% en estrategia y ejecución visual. Como referencia oficial de mercado en 2026: piezas gráficas comerciales individuales suelen ubicarse entre $40.000 y $100.000 COP según complejidad; planes mensuales de diseño para redes sociales oscilan entre $300.000 y $600.000 COP.',
            'Por su parte, un proyecto completo de Identidad Visual Esencial arranca alrededor de $650.000 COP, mientras que una landing page comercial optimizada para conversión y SEO parte desde $850.000 COP dependiendo de secciones, integraciones y contenido. Contar con tarifas públicas y una calculadora de presupuesto en vivo permite evaluar el alcance antes de comprometer recursos.',
          ],
          en: [
            'Inside a lean independent studio—where you work directly with the creative director without paying agency overhead—every peso goes into craft and execution. As a 2026 benchmark: standalone commercial graphic pieces typically range from $40,000 to $100,000 COP, while monthly social media design plans span $300,000 to $600,000 COP.',
            'An Essential Visual Identity system starts around $650,000 COP, and a conversion-ready commercial landing page starts from $850,000 COP depending on scope and integrations. Public rate cards and live estimators let teams plan with total clarity.',
          ],
        },
      },
      {
        id: 'que-debe-incluir-cotizacion-seria',
        heading: {
          es: 'Qué debe especificar una cotización profesional antes de pagar el anticipo',
          en: 'What a serious studio proposal must specify before any deposit',
        },
        paragraphs: {
          es: [
            'Más importante que el precio final es la claridad del alcance. Antes de transferir el 50% de anticipo habitual en la industria, toda propuesta seria debe detallar por escrito: lista exacta de entregables y formatos de archivo, número de rondas de ajuste incluidas (el estándar saludable son 2 rondas formales), tiempos estimados de entrega y qué elementos quedan fuera del alcance para evitar cobros sorpresa.',
            'También conviene verificar si existe una garantía técnica posterior a la entrega. Una garantía de 5 días hábiles para corregir cualquier detalle tipográfico o ajuste menor demuestra respaldo profesional y seriedad operativa.',
          ],
          en: [
            'Even more important than the headline figure is scope clarity. Before transferring the standard 50% kickoff deposit, every serious proposal should specify exact deliverables, file formats, included revision rounds (2 formal rounds is the healthy studio standard), turnaround dates, and explicit exclusions.',
            'Always confirm post-delivery support as well: an official 5-business-day technical warranty for minor typographical or export fixes signals genuine studio accountability.',
          ],
        },
      },
      {
        id: 'como-priorizar-inversion-etapas',
        heading: {
          es: 'Cómo priorizar tu inversión creativa por etapas si estás iniciando',
          en: 'How to phase your creative investment if you are just launching',
        },
        paragraphs: {
          es: [
            'No todas las marcas necesitan contratar todo el catálogo el primer día. Si estás lanzando un negocio, la secuencia con mayor retorno suele ser: primero consolidar una identidad visual limpia y versátil; segundo, activar tu pieza comercial principal (menú digital, brochure o landing page orientada a WhatsApp); y tercero, sostener presencia constante en redes sociales y producción audiovisual corta.',
            'Escalar en fases ordenadas te permite empezar a facturar con imagen profesional desde el primer mes y reinvertir las utilidades en expandir tu ecosistema digital sin endeudamiento innecesario.',
          ],
          en: [
            'Not every brand needs to commission an entire catalog on day one. The highest-ROI sequence for growing businesses is phased: first lock in a clean, versatile visual identity; second ship your primary sales asset (digital menu, brochure, or WhatsApp-connected landing page); third sustain momentum through monthly social design and short-form video.',
            'Building in disciplined phases lets you launch with high credibility from month one and reinvest revenue into expanding your digital presence.',
          ],
        },
      },
    ],
    takeaways: {
      es: [
        'Compara cotizaciones por entregables, archivos editables y garantía, no solo por precio bajo.',
        'Exige claridad en el esquema 50/50, 2 rondas de ajustes incluidas y cronograma oficial.',
        'Prioriza por fases: identidad visual sólida primero, luego web/menú comercial y contenido mensual.',
        'Utiliza herramientas de presupuesto en vivo para proyectar tu inversión real en COP.',
      ],
      en: [
        'Compare proposals on deliverables, editable master files, and warranty—not raw low price.',
        'Require written clarity on 50/50 milestones, 2 included revision rounds, and turnaround dates.',
        'Phase your rollout: brand identity first, flagship web/menu second, ongoing social third.',
        'Use transparent COP rate cards and live estimators to forecast your project budget accurately.',
      ],
    },
    faq: [
      {
        question: {
          es: '¿Cómo funcionan los pagos al contratar un estudio creativo en Colombia?',
          en: 'How do studio payment milestones typically work in Colombia?',
        },
        answer: {
          es: 'El estándar profesional es 50% de anticipo para reservar producción e iniciar el proyecto, y 50% restante contra aprobación final antes de la entrega definitiva de archivos maestros o publicación web.',
          en: 'The standard studio structure is a 50% deposit to schedule production and begin work, followed by the remaining 50% upon final sign-off before master file handoff or launch.',
        },
      },
      {
        question: {
          es: '¿Puedo calcular un estimado exacto antes de hablar con el estudio?',
          en: 'Can I calculate a transparent estimate before contacting the studio?',
        },
        answer: {
          es: 'Sí. En nuestra sección de Servicios y Contacto encuentras tarifas oficiales en COP y una calculadora interactiva en vivo para combinar los servicios que necesitas.',
          en: 'Yes. Our Services and Contact pages provide official COP rates plus an interactive live budget calculator to combine the exact deliverables you need.',
        },
      },
    ],
    relatedPage: 'services',
    relatedPageLabel: {
      es: 'Consultar catálogo oficial de tarifas en COP',
      en: 'View official COP services rate card',
    },
    quoteRef: {
      es: 'Solicitud de presupuesto personalizado (Blog: Guía de precios 2026)',
      en: 'Custom budget inquiry (Blog: 2026 Pricing Guide)',
    },
  },
];

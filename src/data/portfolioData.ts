import { PortfolioItem } from '../types';

export const PORTFOLIO_DATA: PortfolioItem[] = [
  // 1. Buffalo Grill — Menú Digital Abril 2025 (Barranquilla)
  {
    id: 'buffalo-grill-menu-digital-2025',
    title: 'Buffalo Grill — Menú Digital Abril 2025 (Barranquilla)',
    client: 'Buffalo Grill',
    category: 'graphic_design',
    categoryLabel: {
      es: 'Diseño editorial & Menú digital',
      en: 'Editorial Design & Digital Menu',
    },
    description: {
      es: 'Diseño editorial y diagramación completa del Menú Digital 2025 para Buffalo Grill en Barranquilla. Un recorrido visual de 8 páginas que estructura toda la oferta gastronómica del restaurante —desde la portada de marca y Margaritería hasta The Burgers, Brasas, Oh My Ribs!, House Specials, Típicos, Kids, Postres y coctelería— equilibrando fotografía gastronómica de alto apetito, jerarquía clara de precios y el carácter cálido de la marca.',
      en: 'End-to-end editorial design and layout for the 2025 Digital Menu of Buffalo Grill in Barranquilla. An 8-page visual experience organizing the restaurant’s complete culinary offering—from brand cover and Margaritería to The Burgers, Brasas, Oh My Ribs!, House Specials, Colombian Classics, Kids, Desserts, and cocktails—balancing appetizing food photography, clear price hierarchy, and warm brand character.',
    },
    studioRole: {
      es: 'Diseño editorial gastronómico, dirección de arte, arquitectura de información de carta, tratamiento fotográfico y exportación optimizada para lectura digital y QR.',
      en: 'Culinary editorial design, art direction, menu information architecture, food photography retouching, and digital/QR-optimized layout production.',
    },
    servicesDone: {
      es: [
        'Diseño de portada tipográfica de marca y sistema de retículas de 8 páginas',
        'Arquitectura de categorías y jerarquía visual de platos, combos y precios',
        'Integración y retoque de fotografía gastronómica y de coctelería',
        'Creación de distintivos visuales por sección (Margaritería, Kids Favorites, 2x1, platos recomendados)',
        'Optimización de archivo PDF ligero y legible para consulta desde dispositivos móviles',
      ],
      en: [
        'Typographic brand cover and 8-page editorial grid system',
        'Category architecture and clear visual hierarchy for dishes, sizes, and pricing',
        'Food and cocktail photography integration and color retouching',
        'Custom section badges and callouts (Margaritería, Kids Favorites, promos, house favorites)',
        'Lightweight, mobile-legible PDF mastering for QR and digital consultation',
      ],
    },
    image: '/assets/portfolio/buffalo-menu-2025/cover.jpg',
    pdfUrl: '/assets/aistudio/MEN__DIGITAL_ABRIL_2025_BARRANQUILLA_6eae9287.pdf',
    pdfLabel: {
      es: 'Descargar Menú en PDF',
      en: 'Download Menu PDF',
    },
    pdfFilename: 'Menu_Digital_Buffalo_Grill_Abril_2025_Barranquilla.pdf',
    documentPages: [
      {
        number: 1,
        src: '/assets/portfolio/buffalo-menu-2025/page-01.jpg',
        label: { es: 'Portada de marca', en: 'Brand Cover' },
      },
      {
        number: 2,
        src: '/assets/portfolio/buffalo-menu-2025/page-02.jpg',
        label: { es: 'Margaritería', en: 'Margaritería' },
      },
      {
        number: 3,
        src: '/assets/portfolio/buffalo-menu-2025/page-03.jpg',
        label: { es: 'The Burgers & Sandwiches', en: 'The Burgers & Sandwiches' },
      },
      {
        number: 4,
        src: '/assets/portfolio/buffalo-menu-2025/page-04.jpg',
        label: { es: 'Entradas, Salads, Brasas & Lunch', en: 'Starters, Salads, Grill & Lunch' },
      },
      {
        number: 5,
        src: '/assets/portfolio/buffalo-menu-2025/page-05.jpg',
        label: { es: 'Oh My Ribs!, House Specials & Bandejas', en: 'Oh My Ribs!, House Specials & Platters' },
      },
      {
        number: 6,
        src: '/assets/portfolio/buffalo-menu-2025/page-06.jpg',
        label: { es: 'Típicos, Pastas, Kids & Postres', en: 'Classics, Pastas, Kids & Desserts' },
      },
      {
        number: 7,
        src: '/assets/portfolio/buffalo-menu-2025/page-07.jpg',
        label: { es: 'Cervezas, Tragos, Vinos & Sodas', en: 'Beers, Spirits, Wines & Sodas' },
      },
      {
        number: 8,
        src: '/assets/portfolio/buffalo-menu-2025/page-08.jpg',
        label: { es: 'Cocteles, Jugos, Bebidas & Cafés', en: 'Cocktails, Juices, Drinks & Coffee' },
      },
    ],
    year: '2025',
    tools: ['Illustrator', 'Photoshop', 'InDesign', 'Diseño editorial'],
    deliverables: {
      es: [
        'Menú digital interactivo en PDF de 8 páginas (Barranquilla)',
        'Portada y sistema modular de secciones gastronómicas',
        'Retoque de producto y adaptación tipográfica para móviles',
        'Artes listos para actualización de temporada y QR en mesa',
      ],
      en: [
        '8-page interactive digital menu PDF (Barranquilla)',
        'Cover artwork and modular culinary section system',
        'Product photography retouching and mobile typography tuning',
        'Production masters ready for seasonal updates and table QR access',
      ],
    },
    highlightMetric: {
      es: 'Carta digital completa de 8 páginas para sede Barranquilla',
      en: 'Complete 8-page digital menu for Barranquilla location',
    },
  },

  // 2. ENTRE BARRILES — Maridaje Jack Daniel's & Certified Angus Beef
  {
    id: 'entre-barriles-maridaje',
    title: 'ENTRE BARRILES — Maridaje Jack Daniel\'s & Certified Angus Beef',
    client: 'Buffalo Grill · Atlantic · Jack Daniel\'s',
    category: 'visual_identity',
    categoryLabel: {
      es: 'Identidad visual · Campaña',
      en: 'Visual Identity · Campaign',
    },
    description: {
      es: 'Maridaje de las mejores expresiones Jack Daniel\'s: una experiencia gastronómica de cinco tiempos donde la grandeza de la carne Certified Angus Beef se encuentra con el carácter inconfundible de Jack Daniel\'s. El proyecto integra el desarrollo del identificador principal y sus variaciones, sistema tipográfico, paleta cromática, elementos gráficos y el look & feel completo para campaña digital y aplicaciones en mesa.',
      en: 'Pairing of the finest Jack Daniel\'s expressions: a five-course culinary experience where the excellence of Certified Angus Beef meets the unmistakable character of Jack Daniel\'s. The project encompasses the primary visual identifier and lockup variations, typographic system, color palette, custom graphic elements, and the full campaign look & feel across digital and on-table collateral.',
    },
    studioRole: {
      es: 'Identidad visual de evento, dirección de arte, sistema gráfico de campaña y diseño de aplicaciones digitales e impresas.',
      en: 'Event visual identity, art direction, campaign graphic system, and digital & print collateral design.',
    },
    servicesDone: {
      es: [
        'Diseño del identificador principal ENTRE BARRILES y variaciones de marca',
        'Definición de paleta cromática, tipografía (Oswald / Montserrat) e iconografía',
        'Piezas digitales de campaña: anuncio de menú 5 tiempos e invitado especial',
        'Aplicaciones físicas de mesa: hablador (table tent), portavasos y fajilla para cubiertos',
      ],
      en: [
        'Primary ENTRE BARRILES logotype and brand mark variations',
        'Color palette, typography system (Oswald / Montserrat), and custom iconography',
        'Digital campaign pieces: 5-course menu promo and special guest spotlight',
        'On-table print collateral: table tent, branded coaster, and cutlery wrap',
      ],
    },
    image: '/assets/aistudio/Tablero_de_campa_a_Entre_Barriles_d1d73939.png',
    year: '2025',
    tools: ['Illustrator', 'Photoshop', 'Branding', 'Dirección de arte'],
    deliverables: {
      es: [
        'Tablero de identidad y variaciones del identificador',
        'Guía de paleta de color, tipografía y elementos gráficos',
        'Piezas promocionales para redes sociales',
        'Artes de mesa: table tent, portavasos y porta-cubiertos',
      ],
      en: [
        'Brand identity board and logo variations',
        'Color palette, typography, and graphic elements guide',
        'Promotional social media artwork',
        'Tabletop print collateral: table tent, coaster, and cutlery band',
      ],
    },
    highlightMetric: {
      es: 'Experiencia gastronómica de 5 tiempos con Atlantic, Buffalo Grill y Jack Daniel\'s',
      en: 'Five-course pairing experience with Atlantic, Buffalo Grill & Jack Daniel\'s',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 2. Chonchi Crunchy — Campaña Día del Padre 2025 (Buffalo Grill)
  {
    id: 'chonchi-crunchy-buffalo-grill',
    title: 'Chonchi Crunchy — Campaña Día del Padre 2025',
    client: 'Buffalo Grill',
    category: 'graphic_design',
    categoryLabel: {
      es: 'Branding · Ilustración · Empaque',
      en: 'Branding · Illustration · Packaging',
    },
    description: {
      es: 'De una idea a una experiencia de marca: Chonchi Crunchy. Para el Día del Padre 2025, desarrollé para Buffalo Grill una campaña especial alrededor de Chonchi Crunchy, una propuesta que me permitió integrar diferentes áreas del diseño en un mismo proyecto. Desde la creación del identificador visual y la ilustración del producto, hasta el desarrollo del look and feel, el diseño del packaging y las piezas para redes sociales y pauta digital. Uno de los retos más interesantes fue trasladar la personalidad del producto a una identidad visual que funcionara tanto en el empaque físico como en los diferentes formatos digitales. Un proyecto que demuestra cómo el diseño puede conectar identidad, producto y comunicación en una misma experiencia.',
      en: 'From an idea to a brand experience: Chonchi Crunchy. For Father\'s Day 2025, I developed a special campaign for Buffalo Grill centered around Chonchi Crunchy, bringing multiple design disciplines together into a single project. From creating the visual identifier and product illustration to developing the campaign look and feel, custom packaging design, and social media and paid digital ad assets. One of the key challenges was translating the product\'s bold personality into a visual identity that works seamlessly across both physical packaging and digital formats—connecting identity, product, and communication into one cohesive experience.',
    },
    studioRole: {
      es: 'Dirección de arte, creación de identificador visual, ilustración de producto, diseño de empaque y campaña publicitaria digital.',
      en: 'Art direction, visual identity design, product illustration, custom packaging design, and digital advertising campaign.',
    },
    servicesDone: {
      es: [
        'Identificador visual Chonchi Crunchy',
        'Look and feel integral de la campaña Día del Padre 2025',
        'Ilustración detallada del producto',
        'Diseño de empaque personalizado para Buffalo Grill',
        'Piezas gráficas para redes sociales',
        'Historias y formatos adaptados para pauta digital',
      ],
      en: [
        'Chonchi Crunchy visual identifier & logotype',
        'Father\'s Day 2025 campaign look and feel',
        'Detailed product illustration',
        'Custom packaging design for Buffalo Grill',
        'Social media graphic assets',
        'Stories and paid digital advertising formats',
      ],
    },
    image: '/assets/aistudio/Campa_a_Chonchi_Crunchy__Branding_y_Sabor_9b50214a.png',
    year: '2025',
    tools: ['Illustrator', 'Photoshop', 'Dirección de arte', 'Packaging', 'Branding'],
    deliverables: {
      es: [
        'Identificador visual Chonchi Crunchy',
        'Look and feel de campaña',
        'Ilustración del producto',
        'Diseño de empaque personalizado',
        'Piezas gráficas para redes sociales',
        'Historias y formatos para pauta digital',
      ],
      en: [
        'Chonchi Crunchy visual identifier',
        'Campaign look and feel',
        'Product illustration',
        'Custom packaging design',
        'Social media graphic pieces',
        'Stories and digital ad formats',
      ],
    },
    highlightMetric: {
      es: 'Campaña integral Día del Padre 2025: identidad, empaque y pauta digital',
      en: 'Integrated Father\'s Day 2025 campaign: identity, packaging & paid social',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 2. CHOCOLATE WHISKY BAR | Ilustración de fachada (Proyecto Oficial Javier Escobar)
  {
    id: 'chocolate-whisky-bar-fachada',
    title: 'CHOCOLATE WHISKY BAR | Ilustración de fachada',
    client: 'Chocolate Whisky Bar',
    category: 'illustration',
    categoryLabel: {
      es: 'Ilustración digital & Fachada',
      en: 'Digital Illustration & Facade',
    },
    description: {
      es: 'Una fachada, una historia y todo un universo ilustrado. 🍫 1920 Chocolate Shop es un proyecto de ilustración digital integral desarrollado para Chocolate Whisky Bar. Desde los frascos y chocolates hasta las molduras arquitectónicas, cada elemento fue ilustrado y diseñado para transformar una fachada comercial en una experiencia visual inspirada en las antiguas chocolaterías de los años veinte. Un proyecto donde la ilustración sale de la pantalla y cobra vida en el espacio real.',
      en: 'A facade, a story, and a whole illustrated universe. 🍫 1920 Chocolate Shop is a comprehensive digital illustration project crafted for Chocolate Whisky Bar. From glass jars and chocolates to architectural moldings, each element was illustrated and designed to turn a commercial storefront into a visual experience inspired by 1920s European chocolate shops. A project where digital art steps off the screen and comes to life in physical space.',
    },
    studioRole: {
      es: 'Concepto visual, ilustración digital integral, diseño y modelado de fachada, adaptación técnica para aplicación física y ambientación comercial.',
      en: 'Visual concept, end-to-end digital illustration, facade architectural design, physical adaptation specifications, and commercial spatial atmosphere.',
    },
    servicesDone: {
      es: [
        'Concepto visual y dirección de arte inspirada en los años 1920',
        'Ilustración digital integral: molduras, frascos, cristalería, lámparas y chocolates',
        'Diseño arquitectónico de fachada y rotulación 1920 Chocolate Shop',
        'Adaptación técnica para producción física e instalación en carpintería real',
        'Ambientación comercial para la entrada speakeasy del bar',
      ],
      en: [
        'Visual concept and art direction inspired by 1920s European heritage',
        'Comprehensive digital illustration: moldings, jars, glassware, pendant lights and confections',
        'Architectural storefront design and 1920 Chocolate Shop gilded signage',
        'Technical production specifications for on-site physical carpentry installation',
        'Commercial speakeasy entrance design and atmosphere',
      ],
    },
    image: '/assets/portfolio/chocolate-whisky-bar-cover.png',
    gallery: [
      {
        type: 'image',
        src: '/assets/portfolio/chocolate-whisky-bar-full.png',
        alt_es: 'Lámina de presentación completa del proyecto: Concepto, Detalles de ilustración, Aplicación real y Proceso',
        alt_en: 'Full presentation sheet: Concept, Illustration details, Real physical application, and Process',
      },
    ],
    year: '2025',
    tools: ['Ilustración digital', 'Photoshop', 'Illustrator', 'Dirección de arte'],
    deliverables: {
      es: [
        'Ilustración digital integral en alta resolución para gran formato',
        'Planos de ensamble y adaptación para aplicación en fachada física',
        'Lámina de presentación conceptual con desglose de detalles y proceso',
        'Registro fotográfico de la aplicación real en el local comercial',
      ],
      en: [
        'High-definition master digital illustration for large-format production',
        'Assembly layouts and specifications for physical facade execution',
        'Comprehensive concept sheet detailing craftsmanship, assets, and step-by-step process',
        'Photographic documentation of the physical on-site installation',
      ],
    },
    highlightMetric: {
      es: 'La ilustración sale de la pantalla y cobra vida en el espacio real',
      en: 'Digital illustration steps off the screen and comes to life in physical space',
    },
    externalUrl: 'https://www.behance.net/gallery/258093715/CHOCOLATE-WHISKY-BAR-Ilustracion-de-fachada',
  },

  // 2. Grupo TRG — Logo e identidad de marca (Proyecto Externo de Cliente)
  {
    id: 'grupo-trg-identidad',
    title: 'Grupo TRG — Logo e identidad de marca',
    client: 'Grupo TRG',
    category: 'visual_identity',
    categoryLabel: {
      es: 'Identidad visual',
      en: 'Visual Identity',
    },
    description: {
      es: 'Manual de marca de Grupo TRG: desarrollo integral de la identidad corporativa, sistema de logomarca, geometría constructiva, paleta de colores y pautas de aplicación en papelería y medios.',
      en: 'Grupo TRG brand manual: full corporate identity development, logo mark system, geometric construction, corporate color palette, and multi-medium application guidelines.',
    },
    studioRole: {
      es: 'Dirección de arte, diseño de marca y redacción técnica del manual de normas gráficas.',
      en: 'Art direction, brandmark design, and technical authoring of graphic standards manual.',
    },
    servicesDone: {
      es: [
        'Diseño y vectorización de imagotipo corporativo',
        'Manual normativo integral de identidad de marca',
        'Construcción geométrica, proporciones y zonas de reserva',
        'Paleta de color corporativa (Pantone, CMYK, RGB, HEX)',
        'Normas de coexistencia y usos correctos e incorrectos',
      ],
      en: [
        'Corporate imagotype design and vectorization',
        'Comprehensive brand standards manual in PDF',
        'Geometric grid construction, proportions and clear space',
        'Corporate color palette (Pantone, CMYK, RGB, HEX)',
        'Lockup standards and correct/incorrect usage rules',
      ],
    },
    image: '/assets/portfolio/grupo-trg-portada.jpg',
    pdfUrl: 'https://javierescobar.lovable.app/__l5e/assets-v1/ff6b9584-ec80-479d-996c-c62604210b94/grupo-trg-manual-de-marca.pdf',
    year: '2025',
    deliverables: {
      es: ['Manual de marca oficial en PDF (alta resolución)', 'Paquete de logotipos en .AI, .SVG, .PNG y .PDF', 'Paleta institucional y tipografías'],
      en: ['Official brand guidelines PDF (print ready)', 'Vector logo package in .AI, .SVG, .PNG and .PDF', 'Brand assets kit and typographic specs'],
    },
    highlightMetric: {
      es: 'Manual normativo de marca completo con documento descargable',
      en: 'Comprehensive brand identity manual with downloadable guidelines',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 2. Buffalo Grill Buckets — Diseño de empaque (Proyecto Externo de Cliente)
  {
    id: 'buffalo-grill-buckets',
    title: 'Buffalo Grill Buckets — Diseño de empaque',
    client: 'Buffalo Grill',
    category: 'graphic_design',
    categoryLabel: {
      es: 'Diseño gráfico y empaque',
      en: 'Graphic Design & Packaging',
    },
    description: {
      es: 'Diseño de empaque para los buckets de Buffalo Grill: etiquetas envolventes con la identidad enérgica de la marca, claims de sabor y mensajes directos en superficie.',
      en: 'Packaging design for Buffalo Grill buckets: wraparound labels expressing the high-energy brand persona, flavor claims, and bold on-pack messaging.',
    },
    studioRole: {
      es: 'Diseño estructural de gráfica de empaque, adaptación de marca para gastronomía y preparación de archivos preprensa.',
      en: 'Packaging graphic layout, food-service brand adaptation, and prepress production files.',
    },
    servicesDone: {
      es: [
        'Diseño y diagramación de etiqueta cilíndrica de bucket',
        'Tratamiento tipográfico de titulares y copies de sabor',
        'Adaptación cromática para impresión litográfica en cartón',
        'Artes mecánicos finales listos para imprenta',
      ],
      en: [
        'Cylindrical bucket label graphic design & layout',
        'Bold typographic headline and flavor claim treatment',
        'Color management calibrated for litho board printing',
        'Final prepress mechanical art files',
      ],
    },
    image: '/assets/portfolio/buffalo-grill-buckets.png',
    year: '2025',
    deliverables: {
      es: ['Planos mecánicos con líneas de troquel', 'Archivos listos para imprenta en CMYK', 'Mockups 3D hiperrealistas de presentación'],
      en: ['Mechanical dieline templates', 'Press-ready CMYK production files', 'Hyperrealistic 3D presentation mockups'],
    },
    highlightMetric: {
      es: 'Empaque de alta rotación para cadena de restaurantes',
      en: 'High-turnover packaging for commercial restaurant chain',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 3. Infinitek Paris — Ilustración de empaque Madres (Proyecto Externo de Cliente)
  {
    id: 'infinitek-paris-madres',
    title: 'Ilustración de empaque y campaña Madres — Infinitek Paris',
    client: 'Infinitek Paris',
    category: 'illustration',
    categoryLabel: {
      es: 'Ilustración',
      en: 'Illustration',
    },
    description: {
      es: 'Ilustración botánica de autor para la caja conmemorativa del Día de las Madres de Infinitek Paris: pieza artística principal, patrón del empaque y aplicaciones de lujo.',
      en: 'Signature botanical illustration for Infinitek Paris Mother\'s Day limited edition box: hero artwork, seamless packaging pattern, and luxury cosmetic applications.',
    },
    studioRole: {
      es: 'Ilustración botánica artística, dirección estética de campaña y diseño de patrones para cosmética de alta gama.',
      en: 'Artistic botanical illustration, campaign aesthetic direction, and luxury cosmetic pattern design.',
    },
    servicesDone: {
      es: [
        'Ilustración floral botánica a mano alzada y vectorización',
        'Patrón de repetición continua (seamless pattern)',
        'Composición para tapa y laterales de caja rígida de lujo',
        'Definición de acabados especiales en estampado metalizado',
      ],
      en: [
        'Hand-drawn and vectorized botanical floral illustration',
        'Seamless continuous repeating pattern',
        'Lid and sidewall layout for rigid cosmetic keepsake box',
        'Foil stamping and spot varnish finishing specs',
      ],
    },
    image: '/assets/portfolio/infinitek-madres-cover-hd.jpg',
    gallery: [
      {
        type: 'image',
        src: '/assets/portfolio/infinitek-madres-hd.jpg',
        alt_es: 'Presentación de la campaña de madres de Infinitek Paris: ilustración, caja y aplicaciones',
        alt_en: 'Infinitek Paris Mother\'s Day campaign presentation: illustration, box and applications',
      },
    ],
    year: '2025',
    deliverables: {
      es: ['Ilustraciones maestras en alta resolución (300 DPI)', 'Patrón floral vectorial escalable', 'Guía de acabados litográficos de lujo'],
      en: ['300 DPI master illustration assets', 'Scalable vector floral pattern', 'Luxury litho finishing specification guide'],
    },
    highlightMetric: {
      es: 'Campaña conmemorativa internacional de cosmética',
      en: 'International commemorative cosmetic seasonal campaign',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 4. Infinitek Paris — Campaña Madres piezas y aplicaciones (Proyecto Externo de Cliente)
  {
    id: 'infinitek-madres-campana',
    title: 'Campaña Madres Infinitek Paris — piezas y aplicaciones',
    client: 'Infinitek Paris',
    category: 'graphic_design',
    categoryLabel: {
      es: 'Campaña y aplicaciones',
      en: 'Campaign & Collateral',
    },
    description: {
      es: 'Aplicaciones comerciales y promocionales de la campaña de madres de Infinitek Paris: empaque floral, gift card con acabados especiales, piezas para redes sociales y kit conmemorativo Amor&Vida.',
      en: 'Omnichannel commercial collateral for Infinitek Paris Mother\'s Day campaign: floral packaging, special-finish gift cards, social media assets, and the commemorative Amor&Vida kit.',
    },
    studioRole: {
      es: 'Diseño integral de campaña, diagramación de piezas impresas y adaptación para canales digitales.',
      en: 'Comprehensive campaign design, print collateral layout, and digital channel adaptation.',
    },
    servicesDone: {
      es: [
        'Diseño de gift card con acabados especiales',
        'Piezas de comunicación visual para redes sociales (feed y stories)',
        'Material POP de soporte para tienda y puntos de distribución',
        'Diseño de presentación del kit Amor&Vida',
      ],
      en: [
        'Luxury gift card with foil accents',
        'Social media visual storytelling pieces (feed & stories)',
        'In-store retail POP collateral',
        'Amor&Vida commemorative gift kit packaging collateral',
      ],
    },
    image: '/assets/portfolio/infinitek-campana-cover.jpg',
    gallery: [
      {
        type: 'image',
        src: '/assets/portfolio/infinitek-campana-full.jpg',
        alt_es: 'Presentación completa de la campaña de madres de Infinitek Paris: empaque, gift card, redes y kit Amor&Vida',
        alt_en: 'Full presentation of the Infinitek Paris Mother\'s Day campaign: packaging, gift card, social pieces and the Amor&Vida kit',
      },
    ],
    year: '2025',
    deliverables: {
      es: ['Kit de piezas impresas para imprenta', 'Colección de plantillas para redes sociales', 'Guía de estilo de la campaña'],
      en: ['Press-ready print collateral package', 'Social media template collection', 'Campaign visual style guide'],
    },
    highlightMetric: {
      es: 'Lanzamiento especial con kit Amor&Vida para temporada de madres',
      en: 'Special Mother\'s Day kit launch across retail and digital',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 5. Buffalo Grill — Campaña Desgranado Buffalo piezas impresas (Proyecto Externo de Cliente)
  {
    id: 'desgranado-buffalo-print',
    title: 'Campaña Desgranado Buffalo — piezas impresas',
    client: 'Buffalo Grill',
    category: 'graphic_design',
    categoryLabel: {
      es: 'Publicidad e impresos',
      en: 'Advertising & Print',
    },
    description: {
      es: 'Campaña Desgranado Buffalo para Buffalo Grill: creación del identificador visual de campaña y aplicaciones impresas como tropezones de mesa (table tents), flyers promocionales, etiquetas para empaques y stickers.',
      en: 'Desgranado Buffalo campaign for Buffalo Grill: creation of the campaign visual lockup and printed applications including table tents, promotional flyers, takeout packaging labels, and branded stickers.',
    },
    studioRole: {
      es: 'Diseño gráfico promocional, identidad de producto para menú y producción de material POP para restaurantes.',
      en: 'Promotional graphic design, menu product identity, and restaurant POP production.',
    },
    servicesDone: {
      es: [
        'Creación del logotipo e identificador de la campaña Desgranado',
        'Tropezones de mesa (table tents) troquelados',
        'Flyers publicitarios de entrega rápida y volantes comerciales',
        'Stickers de seguridad y personalización para empaques delivery',
      ],
      en: [
        'Custom Desgranado campaign lockup and typography',
        'Die-cut point-of-sale table tents',
        'Handout promotional flyers and insert menus',
        'Tamper-evident takeout stickers and brand badges',
      ],
    },
    image: '/assets/portfolio/desgranado-cover.jpg',
    gallery: [
      {
        type: 'image',
        src: '/assets/portfolio/desgranado-full.jpg',
        alt_es: 'Presentación completa de la campaña Desgranado Buffalo: concepto, identidad visual y aplicaciones',
        alt_en: 'Full presentation of the Desgranado Buffalo campaign: concept, visual identity and applications',
      },
    ],
    year: '2025',
    deliverables: {
      es: ['Artes finales con líneas de corte y troquel', 'Archivos listos para producción litográfica', 'Guía de montaje para locales'],
      en: ['Die-cut mechanical art files', 'Production-ready print assets in CMYK', 'Local restaurant setup instructions'],
    },
    highlightMetric: {
      es: 'Presencia en mesas y empaques en todos los restaurantes de la cadena',
      en: 'On-table and packaging presence across all chain locations',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 6. Varadero — Cata de Ron campaña para redes (Proyecto Externo de Cliente)
  {
    id: 'varadero-cata-de-ron',
    title: 'Varadero — Cata de Ron: campaña para redes',
    client: 'Varadero',
    category: 'social_media',
    categoryLabel: {
      es: 'Redes y contenido',
      en: 'Social & Content',
    },
    description: {
      es: 'Campaña visual completa para la Cata de Ron de Varadero: diseño de logos del evento, paleta de color nocturna, artes promocionales para redes sociales y dirección de fotografía conceptual generada con IA.',
      en: 'Full visual campaign for Varadero\'s Rum Tasting event: event logo creation, rich nocturnal color palette, promotional social artwork, and AI-directed conceptual photography.',
    },
    studioRole: {
      es: 'Dirección creativa, diseño de campaña para redes sociales, branding de evento y generación de imágenes con IA.',
      en: 'Creative direction, social media campaign design, event branding, and AI imagery generation.',
    },
    servicesDone: {
      es: [
        'Diseño del logotipo e insignia para la Cata de Ron',
        'Paleta de color premium inspirada en el añejamiento del ron',
        'Generación y curaduría de imágenes conceptuales mediante IA',
        'Parrilla de artes promocionales para Instagram (feed y stories)',
      ],
      en: [
        'Event lockup and rum tasting badge design',
        'Warm amber palette inspired by barrel-aged rum',
        'AI conceptual scene generation and digital retouching',
        'Promotional Instagram feed and story campaign grid',
      ],
    },
    image: '/assets/portfolio/varadero-cata-ron.png',
    year: '2025',
    tools: ['IA generativa', 'Photoshop', 'Illustrator'],
    deliverables: {
      es: ['Pack de artes para redes sociales (1080x1080, 1080x1350 y 1080x1920)', 'Logotipo del evento en formatos vectoriales', 'Fotografías conceptuales en alta resolución'],
      en: ['Social media asset pack (square, portrait and story dimensions)', 'Vector event logo assets', 'High-res conceptual imagery'],
    },
    highlightMetric: {
      es: 'Integración pionera de IA generativa para imágenes publicitarias',
      en: 'Pioneering integration of generative AI for commercial campaign imagery',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },

  // 7. Buffalo Grill 25 años — Stand Sabor Barranquilla (Proyecto Externo de Cliente)
  {
    id: 'buffalo-sabor-barranquilla-2026',
    title: 'Buffalo Grill 25 años — Stand y piezas para Sabor Barranquilla 2026',
    client: 'Buffalo Grill',
    category: 'graphic_design',
    categoryLabel: {
      es: 'Stand y gran formato',
      en: 'Booth & Large Format',
    },
    description: {
      es: 'Diseño arquitectónico y gráfico del stand de Buffalo Grill para la feria Sabor Barranquilla 2026 celebrando sus 25 años, junto con piezas impresas: menú ferial en gran formato, flyers comerciales y posters conmemorativos.',
      en: 'Graphic and architectural booth design for Buffalo Grill at Sabor Barranquilla 2026 celebrating 25 years, alongside commercial print collateral: large-format fair menu, promotional flyers and anniversary posters.',
    },
    studioRole: {
      es: 'Diseño espacial y gráfico para feria gastronómica, rotulación de gran formato y preparación de artes impresos.',
      en: 'Spatial and graphic exhibition booth design, large-format graphics, and print production.',
    },
    servicesDone: {
      es: [
        'Diseño de pared posterior, counter y frontis del stand ferial',
        'Identificador conmemorativo Buffalo Grill 25 Años',
        'Menú especial para asistentes a la feria en gran formato',
        'Flyers y material promocional de mano para visitantes',
      ],
      en: [
        'Backdrop wall, counter fascia and overhead booth graphics',
        'Commemorative Buffalo Grill 25th Anniversary badge',
        'Large-format exhibition menu board for event attendees',
        'Handout flyers and promotional collateral for visitors',
      ],
    },
    image: '/assets/portfolio/buffalo-sabor-barranquilla-2026.png',
    year: '2026',
    deliverables: {
      es: ['Artes en escala 1:1 a 150 DPI para impresión en lona y vinilo adhesivo', 'Plano de ensamble y guía de instalación', 'Archivos de imprenta para menú y flyers'],
      en: ['1:1 scale art at 150 DPI for vinyl and banner printing', 'Booth setup and installation layout diagram', 'Press-ready files for menus and flyers'],
    },
    highlightMetric: {
      es: 'Stand de alto flujo en la feria gastronómica más representativa del Caribe',
      en: 'High-traffic exhibition booth at the Caribbean\'s premier food expo',
    },
    externalUrl: 'https://javierescobar.lovable.app/es/portafolio',
  },
];

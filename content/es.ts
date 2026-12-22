// Spanish copy. The Content type keeps it in step with content/en.ts.
import type { Content } from "./en";

const COUNTRIES = [
  "Puerto Rico", "Estados Unidos", "Canadá", "México", "Costa Rica", "Paraguay",
  "Venezuela", "Colombia", "Reino Unido", "Irlanda", "Indonesia",
  "Singapur", "Islas Vírgenes", "China",
];

export const es: Content = {
  lang: "es",
  meta: {
    home: {
      title: "Perfect Calibrations Inc. | Calibración trazable a NIST | Vega Alta, Puerto Rico",
      description:
        "Calibración de instrumentos trazable a NIST, calificación de equipos FAT/SAT/IQ/OQ/PQ, máquinas de recubrimiento, prensas de tabletas y apoyo en cumplimiento cGMP para la manufactura farmacéutica, desde Vega Alta, Puerto Rico.",
    },
    services: {
      title: "Servicios de calibración y calificación de equipos | Perfect Calibrations Inc.",
      description:
        "Calibración de instrumentos trazable a NIST, servicio a máquinas de recubrimiento y prensas de tabletas, y calificación de equipos FAT/SAT/IQ/OQ/PQ para manufactureras farmacéuticas.",
    },
    about: {
      title: "Nosotros | Perfect Calibrations Inc.",
      description:
        "Conozca a Perfect Calibrations Inc., la compañía de Vega Alta, Puerto Rico, fundada por Noel Jiménez, que calibra y califica equipos para manufactureras farmacéuticas.",
    },
    contact: {
      title: "Contacto y cotizaciones | Perfect Calibrations Inc.",
      description:
        "Solicite una cotización para calibrar instrumentos o calificar equipos. Llame al (787) 486-3112 o escríbanos a Vega Alta, Puerto Rico.",
    },
  },
  nav: {
    home: "Inicio",
    services: "Servicios",
    about: "Nosotros",
    contact: "Contacto",
    main: "Navegación principal",
    footer: "Pie de página",
    menu: "Menú",
    quote: "Pedir cotización",
  },
  footer: {
    description:
      "Instalación y calibración de instrumentación y control. Calibración trazable a NIST, calificación de equipos y apoyo en control de procesos para la manufactura farmacéutica e industrial, desde Vega Alta, Puerto Rico, para clientes en todo el mundo.",
    navigation: "Navegación",
    contact: "Contacto",
    cell: "Celular",
    office: "Oficina",
    rights: "Todos los derechos reservados.",
    credit: "Sitio web por",
  },
  home: {
    title: "Calibración para la manufactura farmacéutica",
    lead: "Desde manómetros hasta prensas de tabletas, ofrecemos calibración trazable a NIST y calificación de equipos. Cada calibración incluye un certificado.",
    stats: [
      ["30+ años", "de experiencia"],
      ["500+", "instrumentos calibrados"],
      [String(COUNTRIES.length), "países y territorios"],
      ["24/7", "apoyo en turnos extendidos"],
    ],
    clients: "Clientes y colaboradores",
    viewAll: "Ver todos",
    viewAllContext: "los clientes y colaboradores",
    calibrate: "Qué calibramos",
    calibrateBody:
      "Probamos y ajustamos los instrumentos contra patrones de referencia trazables a NIST y documentamos los resultados para su equipo de calidad.",
    records: "Registros de calibración",
    recordsBody:
      "Cada instrumento se entrega con un certificado de calibración y la documentación de apoyo para inspecciones de la FDA y auditorías internas.",
    measurements: {
      pressure: ["Presión", "Manómetros, interruptores, transmisores de presión y transmisores de presión diferencial"],
      temperature: ["Temperatura", "RTD y termopares"],
      electrical: ["Eléctricos", "Multímetros digitales, corriente (mA), voltaje (Vdc, Vac), resistencia y frecuencia (Hz)"],
      dimensions: ["Dimensiones", "Micrómetros para medidas con exactitud de 0.001\u00a0mm"],
      mass: ["Masa", "Instrumentos de pesaje y balanzas analíticas con resolución de 0.0001\u00a0g"],
      other: ["Otros parámetros", "Instrumentos de humedad, velocidad de rotación (RPM) y gas"],
    },
    equipment: "Equipos de producción y controles",
    viewServices: "Ver todos los servicios",
    services: [
      ["Calificación de equipos", "Pruebas de aceptación en fábrica y en planta (FAT/SAT), puesta en marcha y protocolos IQ/OQ/PQ, con informes resumidos para la revisión de calidad."],
      ["Máquinas de recubrimiento", "Instalación, modernización, calibración, calificación, solución de problemas y adiestramiento en sistemas Accela-Cota, Compulab y Manesty."],
      ["Prensas de tabletas", "Calibración, solución de problemas y adiestramiento de operadores en prensas Manesty, Korsch y GPM, incluidos los controles TTS2."],
      ["Control de procesos", "Instalación, solución de problemas y reparación de controles electrónicos, neumáticos y computadorizados para equipos de producción."],
    ],
    support: "Apoyo en cGMP",
    supportBody:
      "También ayudamos a mantener los calendarios de calibración, las listas maestras de instrumentos y los procedimientos para resultados fuera de tolerancia.",
    history: "Nuestro equipo trabaja desde Vega Alta, Puerto Rico, con proyectos en planta en América, Europa y Asia.",
    aboutTeam: "Conozca a nuestro equipo",
    worked: "Dónde hemos trabajado",
    ctaTitle: "¿Qué necesita su planta?",
    ctaBody: "Díganos qué instrumentos o máquinas necesitan servicio, dónde está su planta y qué fechas prefiere.",
  },
  countries: COUNTRIES,
  services: {
    title: "Calibración, calificación y control de procesos",
    lead: "Un solo equipo para sus instrumentos, máquinas de recubrimiento, prensas de tabletas y los registros que los acompañan.",
    index: "Servicios en esta página",
    list: [
      {
        id: "calibracion-de-instrumentos",
        title: "Calibración de instrumentos",
        summary:
          "Probamos, ajustamos y certificamos instrumentos de proceso con nuestros propios patrones de referencia, que tienen certificados de calibración trazables a NIST, el Instituto Nacional de Estándares y Tecnología de Estados Unidos.",
        facts: [
          ["Presión", "Manómetros, transmisores, interruptores y transmisores de presión diferencial"],
          ["Temperatura", "Instrumentos de temperatura, RTD y termopares"],
          ["Eléctricos", "Multímetros digitales, corriente (mA), voltaje (Vdc, Vac), resistencia y frecuencia (Hz)"],
          ["Dimensiones", "Micrómetros"],
          ["Otros", "Instrumentos de humedad, RPM, peso y gas"],
          ["Usted recibe", "Un certificado de calibración y la documentación completa de cada instrumento, listos para auditorías de la FDA y de cGMP"],
        ],
      },
      {
        id: "maquinas-de-recubrimiento",
        title: "Máquinas de recubrimiento",
        summary:
          "Las máquinas de recubrimiento de tabletas son nuestra especialidad principal. Nuestro fundador trabaja con ellas desde 1998, en proyectos en América, Europa y Asia.",
        facts: [
          ["Máquinas", "Accela-Cota, Compulab, Continuous Coater, Spectrum, Flex 100 y Manesty"],
          ["En planta", "Desmontaje, instalación, modernización, trabajo mecánico, solución de problemas y calibración"],
          ["Apoyo", "Calificación, adiestramiento de operadores, evaluación de planos y piezas de repuesto"],
          ["Controles", "Sistemas de control y sistemas de control de rociado"],
          ["Trabajos en", "Pfizer, Merck, Mylan, AstraZeneca y Patheon"],
        ],
      },
      {
        id: "prensas-de-tabletas",
        title: "Prensas de tabletas",
        summary:
          "Calibración, solución de problemas y adiestramiento de operadores en máquinas de compresión de tabletas, con el respaldo de adiestramientos en las instalaciones de Manesty en Liverpool, Reino Unido, y en Thomas Engineering.",
        facts: [
          ["Máquinas", "Prensas Manesty, Korsch y GPM"],
          ["Controles", "Sistemas de control de prensas TTS2"],
          ["Trabajos en", "Pfizer Barceloneta y Guayama, Mylan y Blue Caribe"],
        ],
      },
      {
        id: "calificacion-de-equipos",
        title: "Calificación de equipos",
        summary:
          "Llevamos equipos nuevos y existentes por el ciclo completo de calificación y entregamos los protocolos e informes resumidos que su equipo de calidad necesita para la revisión regulatoria.",
        facts: [
          ["Aceptación", "Pruebas de aceptación en fábrica (FAT), pruebas de aceptación en planta (SAT) y puesta en marcha"],
          ["Calificación", "De instalación (IQ), de operación (OQ) y de desempeño (PQ)"],
          ["Coordinación", "Trabajo eléctrico y mecánico, verificación del cableado, arranque, adiestramiento y seguimiento de cada asunto pendiente"],
        ],
      },
      {
        id: "control-de-procesos",
        title: "Control de procesos",
        summary:
          "Instalación, solución de problemas y reparación de sistemas de control electrónicos, neumáticos y computadorizados para equipos de producción.",
        facts: [
          ["Sistemas", "Unidades manejadoras de aire (AHU), colectores de polvo, lavado en sitio (WIP), extractores, tanques de preparación de soluciones y sistemas de rociado"],
          ["A la medida", "Controles de sistemas de rociado, AHU y colectores de polvo diseñados para máquinas de recubrimiento a petición de los clientes"],
          ["Empaque", "Instalación completa de máquinas de empaque, con cableado y planos nuevos"],
        ],
      },
      {
        id: "cumplimiento-cgmp",
        title: "Apoyo en cumplimiento cGMP",
        summary:
          "Le ayudamos a crear y mantener un programa de calibración que resista las auditorías internas de calidad y las inspecciones externas, incluida la norma 21 CFR Parte 211 de la FDA.",
        facts: [
          ["Procedimientos", "Procedimientos de calibración para instrumentos nuevos y para resultados fuera de tolerancia"],
          ["Registros", "Calendarios de calibración y listas maestras de instrumentos"],
          ["Disponibilidad", "En planta o a distancia, en español y en inglés, con apoyo 24/7 en turnos extendidos"],
        ],
      },
    ],
    ctaTitle: "¿Necesita algo que no aparece aquí?",
    ctaBody: "Cuéntenos qué instrumento, máquina o calificación tiene en mente y le diremos cómo podemos ayudarle.",
  },
  about: {
    title: "Hechos en Puerto Rico, con experiencia en plantas de todo el mundo",
    lead: "Perfect Calibrations Inc. se fundó en Vega Alta en 2008, sobre una carrera en instrumentación y control de procesos que comenzó en 1992.",
    storyTitle: "Una compañía de calibración independiente",
    story: [
      "Noel Jiménez fundó la compañía en julio de 2008, después de más de quince años de trabajo práctico, primero en SISCO (hoy Siemens) y luego durante una década en Thomas Engineering, donde dirigió instalaciones de sistemas de recubrimiento en varios países.",
      "Trabajamos con nuestros propios patrones de referencia, con certificados de calibración trazables a NIST, y nos especializamos en máquinas de recubrimiento y prensas de tabletas: instalación, modernización, solución de problemas, calibración, calificación y adiestramiento.",
      "Los instrumentos exactos son la base de una manufactura de calidad. Cuando funcionan bien y están bien documentados, las plantas producen con confianza y los pacientes están mejor protegidos.",
    ],
    careerTitle: "Tres décadas de medición",
    career: [
      { year: "1992", title: "SISCO (hoy Siemens)", role: "Técnico de calibración de instrumentos", detail: "Seis años instalando y calibrando instrumentos de control de procesos para manufactureras en todo Puerto Rico." },
      { year: "1998", title: "Thomas Engineering Caribe", role: "Representante de servicio técnico", detail: "Diez años dirigiendo proyectos de sistemas de recubrimiento en Estados Unidos, Reino Unido, Irlanda, Indonesia, Singapur y México, desde la instalación hasta IQ/OQ y el adiestramiento." },
      { year: "2008", title: "Perfect Calibrations Inc.", role: "Fundada en Vega Alta, Puerto Rico", detail: "Una compañía independiente de calibración y control de procesos, con su propio equipo de referencia trazable a NIST." },
      { year: "Hoy", title: `${COUNTRIES.length} países y territorios`, role: "Calibración, calificación y control de procesos", detail: "Con servicio a Pfizer, Merck, Mylan, AstraZeneca, Patheon, Genentech y otros, y disponibilidad 24/7 en turnos extendidos." },
    ],
    founderRole: "Fundador y CEO",
    founderSummary:
      "Noel atiende a los clientes en planta, por teléfono y por correo electrónico, en español y en inglés, y viaja a las plantas cuando el proyecto lo requiere.",
    training: [
      ["Prensas de tabletas", "Adiestramiento de Manesty en Liverpool, Reino Unido; adiestramiento en Manesty y Korsch en Thomas Engineering"],
      ["Recubrimiento", "Adiestramiento en procesos de recubrimiento en Thomas Engineering y seminarios de recubrimiento de tabletas con Colorcon"],
      ["Instrumentación", "Cursos de control de procesos e instrumentación avanzada"],
      ["GMP", "Seminarios de Buenas Prácticas de Manufactura en compañías farmacéuticas"],
    ],
    principlesTitle: "Cómo trabajamos",
    principles: [
      ["Precisión", "Hacemos cada calibración con cuidado, competencia y trazabilidad a patrones de medición reconocidos."],
      ["Integridad", "Somos claros sobre nuestros métodos, resultados y limitaciones. Nuestra documentación refleja exactamente lo que se hizo."],
      ["Cumplimiento", "Diseñamos cada servicio con los requisitos regulatorios en mente, para que su programa de calibración resista cualquier revisión."],
      ["Confiabilidad", "Usted programa su producción y su control de calidad contando con nosotros. Planificamos el trabajo para que cumpla sus fechas."],
    ],
    ctaTitle: "¿Listo para trabajar con nosotros?",
    ctaBody: "Díganos qué necesita calibrar, instalar o calificar en su planta.",
  },
  contact: {
    title: "Pida una cotización",
    lead: "Díganos qué instrumentos o máquinas necesitan servicio, dónde está su planta y qué fechas prefiere.",
    formTitle: "Envíenos los detalles",
    response: "Procuramos responder en un día laborable.",
    directTitle: "Contáctenos directamente",
    cell: "Celular",
    office: "Oficina",
    email: "Correo electrónico",
    address: "Dirección",
    urgent: "Si su necesidad de calibración o cumplimiento es urgente, llámenos. Atendemos en español y en inglés.",
  },
  form: {
    optional: "(opcional)",
    fullName: "Nombre completo",
    fullNameExample: "Juan del Pueblo",
    company: "Compañía",
    companyExample: "Nombre de su compañía",
    email: "Correo electrónico",
    emailExample: "usted@compania.com",
    phone: "Teléfono",
    message: "¿Qué necesita?",
    messageExample: "Instrumentos o máquinas, ubicación de la planta, fechas preferidas",
    submit: "Pedir cotización",
    sending: "Enviando…",
    sentTitle: "Recibimos su solicitud",
    sentBody: "Gracias por escribirnos. Alguien de nuestro equipo se comunicará con usted pronto.",
    rateLimited: "Ya recibimos varias solicitudes. Espere unos minutos o comuníquese directamente:",
    unavailable: "Su solicitud no se envió. Inténtelo de nuevo o comuníquese directamente:",
    or: "o",
    errors: {
      fullName: "Escriba su nombre completo.",
      company: "Escriba el nombre de su compañía.",
      email: "Escriba su correo electrónico.",
      phone: "Escriba su teléfono.",
      message: "Escriba un mensaje.",
      invalidEmail: "Escriba un correo electrónico válido.",
      tooLong: "Use menos de {max} caracteres.",
    },
  },
};

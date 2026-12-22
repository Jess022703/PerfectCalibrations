// English copy, and the shape every language must follow (see content/es.ts).
type Pair = [name: string, detail: string];
type PageMeta = { title: string; description: string };

export interface Content {
  lang: "en" | "es";
  meta: { home: PageMeta; services: PageMeta; about: PageMeta; contact: PageMeta };
  nav: {
    home: string; services: string; about: string; contact: string;
    main: string; footer: string; menu: string; quote: string;
  };
  footer: {
    description: string; navigation: string; contact: string;
    cell: string; office: string; rights: string; credit: string;
  };
  home: {
    title: string; lead: string; stats: Pair[];
    clients: string; viewAll: string; viewAllContext: string;
    calibrate: string; calibrateBody: string; records: string; recordsBody: string;
    measurements: Record<"pressure" | "temperature" | "electrical" | "dimensions" | "mass" | "other", Pair>;
    equipment: string; viewServices: string; services: Pair[];
    support: string; supportBody: string;
    history: string; aboutTeam: string; worked: string;
    ctaTitle: string; ctaBody: string;
  };
  countries: string[];
  services: {
    title: string; lead: string; index: string;
    list: { id: string; title: string; summary: string; facts: Pair[] }[];
    ctaTitle: string; ctaBody: string;
  };
  about: {
    title: string; lead: string; storyTitle: string; story: string[];
    careerTitle: string; career: { year: string; title: string; role: string; detail: string }[];
    founderRole: string; founderSummary: string; training: Pair[];
    principlesTitle: string; principles: Pair[];
    ctaTitle: string; ctaBody: string;
  };
  contact: {
    title: string; lead: string; formTitle: string; response: string; directTitle: string;
    cell: string; office: string; email: string; address: string; urgent: string;
  };
  form: {
    optional: string; fullName: string; fullNameExample: string; company: string; companyExample: string;
    email: string; emailExample: string; phone: string; message: string; messageExample: string;
    submit: string; sending: string; sentTitle: string; sentBody: string;
    rateLimited: string; unavailable: string; or: string;
    errors: {
      fullName: string; company: string; email: string; phone: string; message: string;
      invalidEmail: string; tooLong: string;
    };
  };
}

// Countries and territories where the team has performed installations and calibrations
const COUNTRIES = [
  "Puerto Rico", "USA", "Canada", "Mexico", "Costa Rica", "Paraguay",
  "Venezuela", "Colombia", "United Kingdom", "Ireland", "Indonesia",
  "Singapore", "Virgin Islands", "China",
];

export const en: Content = {
  lang: "en",
  meta: {
    home: {
      title: "Perfect Calibrations Inc. | NIST-Traceable Calibration | Vega Alta, Puerto Rico",
      description:
        "Perfect Calibrations Inc. provides NIST-traceable instrument calibration, FAT/SAT/IQ/OQ/PQ equipment qualification, coating machine and tablet press services, and cGMP compliance support for pharmaceutical manufacturing — based in Vega Alta, Puerto Rico, serving 14 countries and territories.",
    },
    services: {
      title: "Calibration & Equipment Qualification Services | Perfect Calibrations Inc.",
      description:
        "NIST-traceable instrument calibration, coating machine and tablet press support, and FAT/SAT/IQ/OQ/PQ equipment qualification for pharmaceutical manufacturers.",
    },
    about: {
      title: "About Us | Perfect Calibrations Inc.",
      description:
        "Meet Perfect Calibrations Inc., the Vega Alta, Puerto Rico company founded by Noel Jiménez that calibrates and qualifies equipment for pharmaceutical manufacturers.",
    },
    contact: {
      title: "Contact & Quotes | Perfect Calibrations Inc.",
      description:
        "Request a quote for instrument calibration or equipment qualification. Call (787) 486-3112 or send us a message from Vega Alta, Puerto Rico.",
    },
  },
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    main: "Main navigation",
    footer: "Footer",
    menu: "Menu",
    quote: "Request a Quote",
  },
  footer: {
    description:
      "Instrumentation Control Installation & Calibrations. NIST-traceable calibration, equipment qualification, and process control support for pharmaceutical and industrial manufacturing — based in Vega Alta, Puerto Rico, serving clients worldwide.",
    navigation: "Navigation",
    contact: "Contact",
    cell: "Cell",
    office: "Office",
    rights: "All rights reserved.",
    credit: "Website by",
  },
  home: {
    title: "Calibration for pharmaceutical manufacturing",
    lead: "From pressure gauges to tablet presses, we provide NIST-traceable calibration and equipment qualification. Every calibration includes a certificate.",
    stats: [
      ["30+ years", "of experience"],
      ["500+", "instruments calibrated"],
      [String(COUNTRIES.length), "countries and territories"],
      ["24/7", "extended-shift support"],
    ],
    clients: "Clients & partners",
    viewAll: "View all",
    viewAllContext: "clients and partners",
    calibrate: "What we calibrate",
    calibrateBody:
      "We test and adjust instruments against NIST-traceable reference standards and document the results for your quality team.",
    records: "Calibration records",
    recordsBody:
      "Each instrument comes with a certificate of calibration and supporting documentation for FDA inspections and internal audits.",
    measurements: {
      pressure: ["Pressure", "Gauges, switches, pressure transmitters and differential pressure transmitters"],
      temperature: ["Temperature", "RTDs and thermocouples"],
      electrical: ["Electrical", "Digital multimeters, current (mA), voltage (Vdc, Vac), resistance and frequency (Hz)"],
      dimensions: ["Dimensions", "Micrometers for measurements to 0.001\u00a0mm accuracy"],
      mass: ["Mass", "Weight instruments and analytical balances with 0.0001\u00a0g resolution"],
      other: ["Other parameters", "Humidity, rotational speed (RPM) and gas instruments"],
    },
    equipment: "Production equipment & controls",
    viewServices: "View all services",
    services: [
      ["Equipment qualification", "Factory and site acceptance testing (FAT/SAT), commissioning and IQ/OQ/PQ protocols, with summary reports for quality review."],
      ["Coating machines", "Installation, retrofits, calibration, qualification, troubleshooting and training for Accela-Cota, Compulab and Manesty systems."],
      ["Tablet presses", "Calibration, troubleshooting and operator training for Manesty, Korsch and GPM presses, including TTS2 controls."],
      ["Process control", "Installation, troubleshooting and repair of electronic, pneumatic and computerized controls for production equipment."],
    ],
    support: "cGMP-focused support",
    supportBody: "We also help maintain calibration schedules, instrument master lists and out-of-tolerance procedures.",
    history: "Our team works from Vega Alta, Puerto Rico, with on-site projects across the Americas, Europe and Asia.",
    aboutTeam: "About our team",
    worked: "Where we’ve worked",
    ctaTitle: "What does your plant need?",
    ctaBody: "Tell us which instruments or machines you need serviced, your site location and your preferred dates.",
  },
  countries: COUNTRIES,
  services: {
    title: "Calibration, qualification and process control",
    lead: "One team for your instruments, coating machines, tablet presses and the records that go with them.",
    index: "Services on this page",
    list: [
      {
        id: "instrument-calibration",
        title: "Instrument calibration",
        summary:
          "We test, adjust and certify process instruments with our own reference standards, which carry calibration certificates traceable to NIST, the National Institute of Standards and Technology.",
        facts: [
          ["Pressure", "Gauges, transmitters, switches and differential pressure transmitters"],
          ["Temperature", "Temperature instruments, RTDs and thermocouples"],
          ["Electrical", "Digital multimeters, current (mA), voltage (Vdc, Vac), resistance and frequency (Hz)"],
          ["Dimensions", "Micrometers"],
          ["Other", "Humidity, RPM, weight and gas instruments"],
          ["You receive", "A certificate of calibration and full documentation for each instrument, ready for FDA and cGMP audits"],
        ],
      },
      {
        id: "coating-machines",
        title: "Coating machines",
        summary:
          "Tablet coating machines are our core specialty. Our founder has worked on them since 1998, on projects across the Americas, Europe and Asia.",
        facts: [
          ["Machines", "Accela-Cota, Compulab, Continuous Coater, Spectrum, Flex 100 and Manesty"],
          ["On site", "Removal, installation, retrofit, mechanical work, troubleshooting and calibration"],
          ["Support", "Qualification, operator training, drawing evaluation and spare parts"],
          ["Controls", "Control systems and spray control systems"],
          ["Worked at", "Pfizer, Merck, Mylan, AstraZeneca and Patheon"],
        ],
      },
      {
        id: "tablet-presses",
        title: "Tablet presses",
        summary:
          "Calibration, troubleshooting and operator training for tablet compression machines, backed by training at the Manesty facility in Liverpool, UK and at Thomas Engineering.",
        facts: [
          ["Machines", "Manesty, Korsch and GPM presses"],
          ["Controls", "TTS2 press control systems"],
          ["Worked at", "Pfizer Barceloneta and Guayama, Mylan and Blue Caribe"],
        ],
      },
      {
        id: "equipment-qualification",
        title: "Equipment qualification",
        summary:
          "We carry new and existing equipment through the full qualification cycle and deliver the protocols and summary reports your quality team needs for regulatory review.",
        facts: [
          ["Acceptance", "Factory acceptance testing (FAT), site acceptance testing (SAT) and commissioning"],
          ["Qualification", "Installation (IQ), operational (OQ) and performance (PQ)"],
          ["Coordination", "Electrical and mechanical work, cross-wiring verification, start-up, training and follow-up of every pending item"],
        ],
      },
      {
        id: "process-control",
        title: "Process control",
        summary:
          "Installation, troubleshooting and repair of electronic, pneumatic and computerized control systems for production equipment.",
        facts: [
          ["Systems", "Air handling units (AHU), dust collectors, wash-in-place (WIP), exhaust blowers, solution preparation tanks and spray systems"],
          ["Custom work", "Spray systems, AHU and dust collector controls designed for coating machines at customers’ request"],
          ["Packaging", "Full packaging machine installations, including wiring and new drawings"],
        ],
      },
      {
        id: "cgmp-support",
        title: "cGMP compliance support",
        summary:
          "We help you build and maintain a calibration program that stands up to internal quality audits and external inspections, including FDA 21 CFR Part 211.",
        facts: [
          ["Procedures", "Calibration procedures for new instruments and out-of-tolerance procedures"],
          ["Records", "Calibration schedules and instrument master lists"],
          ["Availability", "On-site or remote, in English and Spanish, with 24/7 extended-shift support"],
        ],
      },
    ],
    ctaTitle: "Need something not listed here?",
    ctaBody: "Tell us about the instrument, machine or qualification you have in mind and we will let you know how we can help.",
  },
  about: {
    title: "Built in Puerto Rico, trusted on plant floors abroad",
    lead: "Perfect Calibrations Inc. was founded in Vega Alta in 2008, on a career in instrumentation and process control that began in 1992.",
    storyTitle: "An independent calibration company",
    story: [
      "Noel Jiménez founded the company in July 2008 after more than fifteen years of hands-on work, first at SISCO (now Siemens) and then for a decade at Thomas Engineering, leading coating system installations in several countries.",
      "We operate our own reference standards with calibration certificates traceable to NIST, and we specialize in coating machines and tablet presses: installation, retrofit, troubleshooting, calibration, qualification and training.",
      "Accurate instruments are the foundation of quality manufacturing. When they perform correctly and are properly documented, plants can produce with confidence and patients are better protected.",
    ],
    careerTitle: "Three decades of measurement",
    // From the founder's professional history (docs/Perfect Calibrations Resume 2020.pdf)
    career: [
      { year: "1992", title: "SISCO (now Siemens)", role: "Instrumentation calibration technician", detail: "Six years installing and calibrating process control instruments for manufacturers across Puerto Rico." },
      { year: "1998", title: "Thomas Engineering Caribe", role: "Technical service representative", detail: "Ten years leading coating system projects in the US, UK, Ireland, Indonesia, Singapore and Mexico, from installation to IQ/OQ and training." },
      { year: "2008", title: "Perfect Calibrations Inc.", role: "Founded in Vega Alta, Puerto Rico", detail: "An independent calibration and process control company with its own NIST-traceable reference equipment." },
      { year: "Today", title: `${COUNTRIES.length} countries and territories`, role: "Calibration, qualification, process control", detail: "Supporting Pfizer, Merck, Mylan, AstraZeneca, Patheon, Genentech and others, with 24/7 extended-shift availability." },
    ],
    founderRole: "Founder & CEO",
    founderSummary:
      "Noel supports customers on site, by phone and by email, in English and Spanish, and travels to plants when the project requires it.",
    training: [
      ["Tablet presses", "Manesty training in Liverpool, UK; Manesty and Korsch training at Thomas Engineering"],
      ["Coating", "Coating process training at Thomas Engineering and tablet coating seminars with Colorcon"],
      ["Instrumentation", "Process control and advanced instrumentation courses"],
      ["GMP", "Good Manufacturing Practices seminars at pharmaceutical companies"],
    ],
    principlesTitle: "How we work",
    principles: [
      ["Precision", "Our calibrations are performed with care, competence and traceability to recognized measurement standards."],
      ["Integrity", "We are open about our methods, results and limitations. Our documentation reflects exactly what was done."],
      ["Compliance", "Every service is designed with regulatory requirements in mind, so your calibration program withstands scrutiny."],
      ["Reliability", "You schedule production and quality operations around us. We plan our work to keep them on time."],
    ],
    ctaTitle: "Ready to work with us?",
    ctaBody: "Tell us what your plant needs calibrated, installed or qualified.",
  },
  contact: {
    title: "Request a quote",
    lead: "Tell us which instruments or machines you need serviced, your site location and your preferred dates.",
    formTitle: "Send us the details",
    response: "We aim to respond within one business day.",
    directTitle: "Contact us directly",
    cell: "Cell",
    office: "Office",
    email: "Email",
    address: "Address",
    urgent: "For urgent calibration or compliance needs, please call. We answer in English and Spanish.",
  },
  form: {
    optional: "(optional)",
    fullName: "Full Name",
    fullNameExample: "John Smith",
    company: "Company",
    companyExample: "Your Company Name",
    email: "Email Address",
    emailExample: "you@company.com",
    phone: "Phone Number",
    message: "What do you need?",
    messageExample: "Instruments or machines, site location, preferred dates",
    submit: "Request a Quote",
    sending: "Sending…",
    sentTitle: "Request Received",
    sentBody: "Thank you for reaching out. A member of our team will contact you shortly.",
    rateLimited: "We already received several requests. Please wait a few minutes, or contact us directly:",
    unavailable: "Your request was not sent. Please try again, or contact us directly:",
    or: "or",
    errors: {
      fullName: "Full name is required.",
      company: "Company name is required.",
      email: "Email address is required.",
      phone: "Phone number is required.",
      message: "Please include a message.",
      invalidEmail: "Please enter a valid email address.",
      tooLong: "Please keep this under {max} characters.",
    },
  },
};

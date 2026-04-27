export type Language = 'en' | 'es'

export const translations = {
  nav: {
    services: { en: 'Services', es: 'Servicios' },
    process: { en: 'Process', es: 'Proceso' },
    whyUs: { en: 'Why Us', es: 'Por Qué Nosotros' },
    faq: { en: 'FAQ', es: 'Preguntas' },
    contact: { en: 'Contact', es: 'Contacto' },
  },
  hero: {
    eyebrow: { 
      en: 'FLORIDA DENTAL LICENSE CONSULTING', 
      es: 'CONSULTORÍA DE LICENCIA DENTAL EN FLORIDA' 
    },
    headlinePart1: { en: 'Your Dental Career in Florida', es: 'Tu Carrera Dental en Florida' },
    headlinePart2: { en: 'Starts Here', es: 'Comienza Aquí' },
    subheadline: {
      en: 'We help foreign-trained dentists and dental hygienists navigate the full revalidation process — from credential evaluation to your Florida license.',
      es: 'Ayudamos a dentistas e higienistas dentales formados en el extranjero a navegar el proceso completo de revalidación — desde la evaluación de credenciales hasta tu licencia en Florida.',
    },
    ctaPrimary: { en: 'Book Free Consultation', es: 'Agendar Consulta Gratuita' },
    ctaSecondary: { en: 'Learn More', es: 'Más Información' },
    stat1: { en: '500+ Professionals Guided', es: '500+ Profesionales Guiados' },
    stat2: { en: '98% Satisfaction', es: '98% Satisfacción' },
    stat3: { en: 'West Palm Beach, FL', es: 'West Palm Beach, FL' },
  },
  stats: {
    stat1: { value: '500+', en: 'Professionals Helped', es: 'Profesionales Asistidos' },
    stat2: { value: '10+', en: 'Years of Experience', es: 'Años de Experiencia' },
    stat3: { value: '100%', en: 'Personalized Service', es: 'Servicio Personalizado' },
    stat4: { value: '2', en: 'Languages Spoken', es: 'Idiomas Hablados' },
  },
  services: {
    title: { en: 'What We Do', es: 'Qué Hacemos' },
    subtitle: {
      en: 'End-to-end support for your Florida dental licensure journey.',
      es: 'Acompañamiento integral para tu proceso de licenciatura dental en Florida.',
    },
    items: [
      {
        icon: '🗂',
        title: { en: 'Credential Evaluation', es: 'Evaluación de Credenciales' },
        description: {
          en: 'Document authentication, transcript evaluation, and equivalency assessment for the Florida Board.',
          es: 'Autenticación de documentos, evaluación de transcripciones y equivalencia ante la Junta Dental de Florida.',
        },
      },
      {
        icon: '📋',
        title: { en: 'Exam Prep Roadmap', es: 'Hoja de Ruta para Exámenes' },
        description: {
          en: 'Full ADEX/CRDTS clinical exam strategy with timeline, resources, and checkpoints.',
          es: 'Estrategia completa para ADEX/CRDTS con cronograma, recursos y puntos de control.',
        },
      },
      {
        icon: '⚖️',
        title: { en: 'Florida Licensure Consulting', es: 'Consultoría de Licenciatura' },
        description: {
          en: 'Application support, background clearance, and jurisprudence exam prep.',
          es: 'Apoyo en la solicitud, verificación de antecedentes y preparación para el examen de jurisprudencia.',
        },
      },
      {
        icon: '🦷',
        title: { en: 'Dental Hygienist Revalidation', es: 'Revalidación para Higienistas' },
        description: {
          en: 'Specialized path for dental hygienists pursuing Florida equivalency.',
          es: 'Ruta especializada para higienistas dentales que buscan equivalencia en Florida.',
        },
      },
      {
        icon: '🤝',
        title: { en: '1-on-1 Ongoing Coaching', es: 'Mentoría 1 a 1 Continua' },
        description: {
          en: 'Personalized mentoring from your first call to the day you receive your license.',
          es: 'Acompañamiento personalizado desde tu primera llamada hasta el día que obtienes tu licencia.',
        },
      },
      {
        icon: '📄',
        title: { en: 'Document Translation & Apostille', es: 'Traducción y Apostilla' },
        description: {
          en: 'Certified translation assistance and apostille coordination.',
          es: 'Asistencia con traducciones certificadas y coordinación de apostilla.',
        },
      },
    ],
  },
  process: {
    title: { en: 'The Path to Your Florida License', es: 'El Camino Hacia Tu Licencia en Florida' },
    steps: [
      {
        icon: '🔍',
        title: { en: 'Free Consultation', es: 'Consulta Gratuita' },
        description: {
          en: 'We assess your credentials and explain your options.',
          es: 'Evaluamos tus credenciales y te explicamos tus opciones.',
        },
      },
      {
        icon: '📊',
        title: { en: 'Custom Action Plan', es: 'Plan de Acción Personalizado' },
        description: {
          en: 'A personalized roadmap built for your specific case.',
          es: 'Una hoja de ruta diseñada para tu caso específico.',
        },
      },
      {
        icon: '🎯',
        title: { en: 'Guided Execution', es: 'Ejecución Guiada' },
        description: {
          en: 'We walk with you through every form, exam, and requirement.',
          es: 'Te acompañamos en cada formulario, examen y requisito.',
        },
      },
      {
        icon: '🏆',
        title: { en: 'Florida License Achieved', es: 'Licencia en Florida Obtenida' },
        description: {
          en: 'You practice. We celebrate.',
          es: 'Tú ejerces. Nosotros celebramos.',
        },
      },
    ],
  },
  whyUs: {
    title: { en: 'Why Eureka', es: 'Por Qué Eureka' },
    quote: {
      en: '"We don\'t just point you in the right direction — we walk the entire path with you."',
      es: '"No solo te indicamos el camino — lo recorremos contigo."',
    },
    benefits: [
      { en: 'Deep expertise in Florida dental law', es: 'Expertos en ley dental de Florida' },
      { en: 'Bilingual Spanish/English team', es: 'Equipo bilingüe español/inglés' },
      { en: 'Personalized attention — never cookie-cutter', es: 'Atención personalizada, nunca genérica' },
      { en: 'Experience with credentials from Latin America, Europe & Asia', es: 'Experiencia con credenciales de América Latina, Europa y Asia' },
      { en: 'Based in West Palm Beach, FL', es: 'Con base en West Palm Beach, FL' },
      { en: 'Real humans, not automated systems', es: 'Personas reales, no sistemas automatizados' },
    ],
  },
  testimonials: {
    title: { en: 'What Our Clients Say', es: 'Lo Que Dicen Nuestros Clientes' },
    items: [
      {
        quote: {
          en: 'Eureka guided me through every step of my revalidation. What seemed impossible became real.',
          es: 'Eureka me guió en cada paso de mi revalidación. Lo que parecía imposible se hizo realidad.',
        },
        name: 'Dr. M.R.',
        country: { en: 'Venezuela', es: 'Venezuela' },
        initials: 'MR',
      },
      {
        quote: {
          en: 'Professional, bilingual, and genuinely invested in my success. Highly recommend.',
          es: 'Profesionales, bilingües y genuinamente comprometidos con mi éxito. Muy recomendados.',
        },
        name: 'Dr. A.K.',
        country: { en: 'Colombia', es: 'Colombia' },
        initials: 'AK',
      },
      {
        quote: {
          en: "As a dental hygienist, I didn't know where to start. Eureka made the process clear and manageable.",
          es: 'Como higienista dental, no sabía por dónde empezar. Eureka hizo el proceso claro y manejable.',
        },
        name: 'L.P.',
        country: { en: 'Mexico', es: 'México' },
        initials: 'LP',
      },
    ],
  },
  faq: {
    title: { en: 'Frequently Asked Questions', es: 'Preguntas Frecuentes' },
    items: [
      {
        question: {
          en: 'Can I practice dentistry in Florida with a foreign degree?',
          es: '¿Puedo ejercer la odontología en Florida con un título extranjero?',
        },
        answer: {
          en: 'Yes — but you must complete credential evaluation and pass required clinical and jurisprudence exams. We guide you through every step of the process.',
          es: 'Sí, pero debes completar una evaluación de credenciales y aprobar los exámenes clínicos y de jurisprudencia requeridos. Te guiamos en cada paso.',
        },
      },
      {
        question: {
          en: 'How long does the full revalidation process take?',
          es: '¿Cuánto tiempo toma el proceso completo de revalidación?',
        },
        answer: {
          en: 'It typically takes between 1 and 3 years depending on your credentials, exam availability, and how quickly you complete each requirement. We help you optimize every step.',
          es: 'Por lo general toma entre 1 y 3 años dependiendo de tus credenciales, disponibilidad de exámenes y qué tan rápido completes cada requisito. Te ayudamos a optimizar cada paso.',
        },
      },
      {
        question: {
          en: 'Do you help dental hygienists as well?',
          es: '¿También ayudan a higienistas dentales?',
        },
        answer: {
          en: 'Absolutely. We have a specialized revalidation path for dental hygienists pursuing Florida equivalency, with tailored guidance for your specific requirements.',
          es: 'Por supuesto. Tenemos una ruta de revalidación especializada para higienistas dentales que buscan equivalencia en Florida, con orientación adaptada a tus requisitos específicos.',
        },
      },
      {
        question: {
          en: 'What countries have you worked with?',
          es: '¿Con qué países han trabajado?',
        },
        answer: {
          en: 'We have experience with credentials from throughout Latin America (Mexico, Venezuela, Colombia, Argentina, and more), Europe, and Asia. Each country has unique requirements that we understand deeply.',
          es: 'Tenemos experiencia con credenciales de toda América Latina (México, Venezuela, Colombia, Argentina y más), Europa y Asia. Cada país tiene requisitos únicos que entendemos profundamente.',
        },
      },
      {
        question: {
          en: 'How much does your consulting service cost?',
          es: '¿Cuánto cuesta su servicio de consultoría?',
        },
        answer: {
          en: 'Our pricing varies based on the scope of services you need. We offer a free initial consultation to assess your situation and provide a personalized quote with no obligation.',
          es: 'Nuestros precios varían según el alcance de los servicios que necesitas. Ofrecemos una consulta inicial gratuita para evaluar tu situación y proporcionar un presupuesto personalizado sin compromiso.',
        },
      },
    ],
  },
  contact: {
    title: { en: 'Ready to Start?', es: '¿Listo para Comenzar?' },
    subtitle: {
      en: 'Book your free consultation today and take the first step toward your Florida dental license.',
      es: 'Agenda tu consulta gratuita hoy y da el primer paso hacia tu licencia dental en Florida.',
    },
    cta: { en: 'Schedule Your Free Consultation', es: 'Agenda Tu Consulta Gratuita' },
    address: '4778 127th Trail N, West Palm Beach, FL 33411',
    email: { en: 'Contact Us', es: 'Contáctanos' },
  },
  footer: {
    copyright: { 
      en: '© 2024 Eureka Healing Center. All rights reserved.', 
      es: '© 2024 Eureka Healing Center. Todos los derechos reservados.' 
    },
    ein: 'EIN: 33-4943652',
  },
}

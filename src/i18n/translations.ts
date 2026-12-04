export type Language = 'es' | 'en';

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectContent {
  title: string;
  description: string;
  help?: string;
}

const projectsEs: ProjectContent[] = [
  {
    title: 'Proyecto Club de Remo',
    description:
      '(ADVERTENCIA: Para utilizar la Demo, debes esperar y recargar la página; backend alojado en un servicio con Cold Starts) Aplicación web full-stack para la gestión de socios y pagos en un club de remo. Desarrollada con Angular para el frontend y Node.js con NestJS para el backend, utilizando MySQL con TypeORM como ORM. Puedes ingresar como: 7, John Doe, 12345678',
  },
  {
    title: 'Tarjeta de Foccaceria',
    description:
      'Tarjeta de fidelidad o de club para juntar sellos a medida que se realizan las compras. Para ingresar: John Doe, 12345678, o bien puedes crearte un usuario',
  },
  {
    title: 'Patitas',
    description:
      'La aplicacion personal de mi emprendimiento "patitas", hecha con React, Node.js y MongoDB (aún en desarrollo)',
  }
];

const projectsEn: ProjectContent[] = [
  {
    title: 'Rowing Club Project',
    description:
      '(WARNING: To use the Demo, please wait and reload the page; the backend is hosted on a service with Cold Starts) Full-stack web application for managing members and payments in a rowing club. Built with Angular for the frontend and Node.js with NestJS for the backend, using MySQL with TypeORM as the ORM. You can log in as: 7, John Doe, 12345678',
  },
  {
    title: 'Foccaceria Loyalty Card',
    description:
      'Loyalty/club card app for collecting stamps as purchases are made. To log in: John Doe, 12345678, or you can create your own user',
  },
  {
    title: 'Patitas',
    description:
      'The personal app for my venture "Patitas", built with React, Node.js and MongoDB (still under development)',
  }
];

export interface LanguageContent {
  meta: {
    title: string;
    description: string;
  };
  header: {
    brand: string;
    nav: {
      about: string;
      experience: string;
      skills: string;
      projects: string;
      contact: string;
    };
    aria: {
      github: string;
      linkedin: string;
      email: string;
      openMenu: string;
      closeMenu: string;
    };
  };
  hero: {
    greeting: string;
    name: string;
    subtitle: string;
    ctaWork: string;
    ctaContact: string;
    languageToggle: string;
  };
  about: {
    title: string;
    photoAlt: string;
    paragraph: string;
    facts: { label: string; value: string }[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
    note: string;
    educationTitle: string;
    education: {
      degree: string;
      institution: string;
      period: string;
      status: string;
      details: string[];
    };
  };
  skills: {
    title: string;
    qa: { category: string; items: string[] };
  };
  projects: {
    title: string;
    codeLabel: string;
    demoLabel: string;
    items: ProjectContent[];
  };
  contact: {
    title: string;
    infoTitle: string;
    location: string;
    form: {
      subject: string;
      name: string;
      email: string;
      message: string;
      submit: string;
    };
    status: {
      sending: string;
      success: string;
      error: string;
    };
  };
  footer: {
    rights: string;
  };
}

export const translations: Record<Language, LanguageContent> = {
  es: {
    meta: {
      title: 'Lucas Gutierrez | Desarrollador Web Full Stack',
      description:
        'Portfolio de Lucas Gutierrez, desarrollador Full Stack con background en QA: Angular, TypeScript, NestJS y Node.js.',
    },
    header: {
      brand: 'Portfolio',
      nav: {
        about: 'Conóceme',
        experience: 'Experiencia',
        skills: 'Habilidades',
        projects: 'Proyectos',
        contact: 'Contacto',
      },
      aria: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Enviar un email',
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
      },
    },
    hero: {
      greeting: '¡Hola! Soy',
      name: 'Lucas Gutierrez',
      subtitle: 'Desarrollador Web Full Stack, creador de ideas y soluciones digitales.',
      ctaWork: 'Mi trabajo',
      ctaContact: 'Contactame',
      languageToggle: 'EN',
    },
    about: {
      title: 'Sobre mí',
      photoAlt: 'Foto de Lucas Gutierrez',
      facts: [
        { label: 'Ubicación', value: 'Villa Carlos Paz, Córdoba, Argentina' },
        { label: 'Inglés', value: 'Competencia profesional completa' },
        { label: 'Disponibilidad', value: 'Remoto, híbrido o presencial (Villa Carlos Paz)' },
        { label: 'Formación', value: 'Técnico Superior en Desarrollo de Software (graduado)' },
      ],
      paragraph:
        'Me gusta transformar ideas en soluciones digitales funcionales y bien diseñadas. Como desarrollador web, me enfoco en crear aplicaciones que sean intuitivas, eficientes y atractivas para el usuario. Cada proyecto es una oportunidad para mejorar y encontrar el equilibrio entre creatividad y rendimiento técnico. Disfruto enfrentar nuevos retos y aprender tecnologías que aporten valor real a los proyectos en los que participo. Mi objetivo es simple: desarrollar soluciones que cumplan su propósito de manera efectiva y bien ejecutada. Deseo aprender de cada proyecto y seguir creciendo, contribuyendo al desarrollo y evolución de esta apasionante área de la tecnología.',
    },
    experience: {
      title: 'Experiencia',
      items: [
        {
          role: 'QA Engineer – Telecom & Production',
          company: 'HiQual',
          period: 'Ago. 2025 – Actualidad',
          location: 'Villa Carlos Paz, Córdoba · Presencial',
          bullets: [
            'Validación y testeo de nuevas tecnologías aplicadas a mediciones en la infraestructura de telecomunicaciones y en procesos de producción.',
            'Pruebas de carga y rendimiento en entornos de alta demanda de dispositivos, detectando y corrigiendo fallas.',
            'Documentación de procesos para asegurar escalabilidad y trazabilidad.',
            'Colaboración directa con equipos de desarrollo para la detección temprana de bugs y la optimización de flujos operativos.',
            'Participación en modelos de filtrado de datos y otros modelos que agilizaron cargas de trabajo.',
          ],
          tags: ['Python', 'Arduino', 'Node.js', 'Node-RED'],
        },
        {
          role: 'Software Developer (Freelance)',
          company: 'Autónomo · Ranchar',
          period: 'Abr. 2026',
          location: 'Villa Carlos Paz, Córdoba · Remoto',
          bullets: [
            'Relevé las necesidades de una focacceria local y desarrollé su página web de tarjeta de fidelidad.',
            'Creada con HTML, CSS y JS y una base de datos en Firebase, que le permite al cliente contar con un flujo de datos de sus compradores para publicidad.',
          ],
          tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
        },
        {
          role: 'Team Lead – Full Stack Developer',
          company: 'Proyecto independiente – Club de Remo App',
          period: 'Mar. 2024 – Nov. 2024',
          location: 'Villa Carlos Paz, Córdoba · Híbrido',
          bullets: [
            'Lideré un equipo de tres desarrolladores para crear una aplicación web de gestión para un club de remo local: usuarios, historial de pagos y préstamos de materiales.',
            'Coordinación del equipo y planificación de funcionalidades.',
            'Arquitectura full stack con Angular (frontend) y NestJS (backend), con base de datos relacional en MySQL y TypeORM.',
            'Flujos diferenciados para usuarios y administradores, con validaciones y autenticación.',
            'Comunicación con el cliente final para validar requisitos y entregar avances iterativos.',
            'Demo funcional terminada; en etapa de negociación con el cliente para su puesta en producción.',
          ],
          tags: ['Angular', 'NestJS', 'MySQL', 'TypeORM'],
        },
      ],
      note: 'También participé en el desarrollo del proyecto Metrika.',
      educationTitle: 'Educación',
      education: {
        degree: 'Técnico Superior en Desarrollo de Software',
        institution: 'Instituto Superior Arturo Umberto Illia',
        period: 'Mar. 2022 – Nov. 2024',
        status: 'Graduado',
        details: [
          'Formación en programación orientada a la web, redes, arquitectura de computadoras, ingeniería de software y más.',
          'Tesis grupal basada en la gestión de la "Asociación Cordobesa de Remo".',
        ],
      },
    },
    skills: {
      title: 'Habilidades',
      qa: {
        category: 'QA y Testing',
        items: [
          'Pruebas de carga y rendimiento',
          'Detección temprana de bugs',
          'Documentación de procesos',
          'Arduino',
          'Node-RED',
        ],
      },
    },
    projects: {
      title: 'Proyectos',
      codeLabel: 'Code',
      demoLabel: 'Demo',
      items: projectsEs,
    },
    contact: {
      title: 'Ponte en contacto',
      infoTitle: 'Información de contacto',
      location: 'Villa Carlos Paz, Córdoba, AR',
      form: {
        subject: 'Asunto',
        name: 'Nombre',
        email: 'Email',
        message: 'Mensaje',
        submit: 'Enviar Mensaje',
      },
      status: {
        sending: 'Enviando...',
        success: '¡Mensaje enviado correctamente!',
        error: 'Ocurrió un error al enviar el mensaje. Probá de nuevo o escribime por email.',
      },
    },
    footer: {
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    meta: {
      title: 'Lucas Gutierrez | Full Stack Web Developer',
      description:
        "Lucas Gutierrez's portfolio, Full Stack developer with a QA background: Angular, TypeScript, NestJS and Node.js.",
    },
    header: {
      brand: 'Portfolio',
      nav: {
        about: 'About',
        experience: 'Experience',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
      },
      aria: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Send an email',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
      },
    },
    hero: {
      greeting: "Hi! I'm",
      name: 'Lucas Gutierrez',
      subtitle: 'Full Stack Web Developer, creator of ideas and digital solutions.',
      ctaWork: 'My work',
      ctaContact: 'Contact me',
      languageToggle: 'ES',
    },
    about: {
      title: 'About me',
      photoAlt: 'Photo of Lucas Gutierrez',
      facts: [
        { label: 'Location', value: 'Villa Carlos Paz, Córdoba, Argentina' },
        { label: 'English', value: 'Full professional proficiency' },
        { label: 'Availability', value: 'Remote, hybrid or on-site (Villa Carlos Paz)' },
        { label: 'Education', value: 'Higher Technician in Software Development (graduated)' },
      ],
      paragraph:
        "I enjoy turning ideas into functional, well-designed digital solutions. As a web developer, I focus on building applications that are intuitive, efficient, and appealing to the user. Every project is a chance to improve and find the balance between creativity and technical performance. I enjoy taking on new challenges and learning technologies that bring real value to the projects I work on. My goal is simple: build solutions that fulfill their purpose effectively and are well executed. I want to keep learning from every project and keep growing, contributing to the development and evolution of this exciting area of technology.",
    },
    experience: {
      title: 'Experience',
      items: [
        {
          role: 'QA Engineer – Telecom & Production',
          company: 'HiQual',
          period: 'Aug 2025 – Present',
          location: 'Villa Carlos Paz, Córdoba · On-site',
          bullets: [
            'Validation and testing of new technologies applied to measurements in telecommunications infrastructure and production processes.',
            'Load and performance testing in high-device-demand environments, detecting and fixing failures.',
            'Process documentation to ensure scalability and traceability.',
            'Working directly with development teams on early bug detection and optimization of operational workflows.',
            'Contributing to data-filtering models and other models that sped up workloads.',
          ],
          tags: ['Python', 'Arduino', 'Node.js', 'Node-RED'],
        },
        {
          role: 'Software Developer (Freelance)',
          company: 'Self-employed · Ranchar',
          period: 'Apr 2026',
          location: 'Villa Carlos Paz, Córdoba · Remote',
          bullets: [
            "Gathered a local focacceria's needs and built its loyalty-card website.",
            'Built with HTML, CSS and JS and a Firebase database, giving the client a data flow of its customers for advertising.',
          ],
          tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
        },
        {
          role: 'Team Lead – Full Stack Developer',
          company: 'Independent project – Rowing Club App',
          period: 'Mar 2024 – Nov 2024',
          location: 'Villa Carlos Paz, Córdoba · Hybrid',
          bullets: [
            'Led a team of three developers to build a management web app for a local rowing club: users, payment history and equipment loans.',
            'Team coordination and feature planning.',
            'Full stack architecture with Angular (frontend) and NestJS (backend), with a relational MySQL database using TypeORM.',
            'Separate flows for users and administrators, with validation and authentication.',
            'Communication with the end client to validate requirements and deliver iterative progress.',
            'Working demo completed; in negotiation with the client for its production launch.',
          ],
          tags: ['Angular', 'NestJS', 'MySQL', 'TypeORM'],
        },
      ],
      note: 'I also took part in the development of the Metrika project.',
      educationTitle: 'Education',
      education: {
        degree: 'Higher Technician in Software Development',
        institution: 'Instituto Superior Arturo Umberto Illia',
        period: 'Mar 2022 – Nov 2024',
        status: 'Graduated',
        details: [
          'Studies in web-oriented programming, networks, computer architecture, software engineering and more.',
          'Group thesis based on the management of the "Asociación Cordobesa de Remo".',
        ],
      },
    },
    skills: {
      title: 'Skills',
      qa: {
        category: 'QA & Testing',
        items: [
          'Load & performance testing',
          'Early bug detection',
          'Process documentation',
          'Arduino',
          'Node-RED',
        ],
      },
    },
    projects: {
      title: 'Projects',
      codeLabel: 'Code',
      demoLabel: 'Demo',
      items: projectsEn,
    },
    contact: {
      title: 'Get in touch',
      infoTitle: 'Contact information',
      location: 'Villa Carlos Paz, Córdoba, AR',
      form: {
        subject: 'Subject',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        submit: 'Send Message',
      },
      status: {
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'An error occurred while sending the message. Please try again or email me directly.',
      },
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
};

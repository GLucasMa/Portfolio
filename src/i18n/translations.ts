export type Language = 'es' | 'en';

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
  };
  skills: {
    title: string;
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
        'Portfolio de Lucas Gutierrez, desarrollador web Full Stack: proyectos con Angular, NestJS, Node.js y React.',
    },
    header: {
      brand: 'Portfolio',
      nav: {
        about: 'Conóceme',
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
      paragraph:
        'Me gusta transformar ideas en soluciones digitales funcionales y bien diseñadas. Como desarrollador web, me enfoco en crear aplicaciones que sean intuitivas, eficientes y atractivas para el usuario. Cada proyecto es una oportunidad para mejorar y encontrar el equilibrio entre creatividad y rendimiento técnico. Disfruto enfrentar nuevos retos y aprender tecnologías que aporten valor real a los proyectos en los que participo. Mi objetivo es simple: desarrollar soluciones que cumplan su propósito de manera efectiva y bien ejecutada. Deseo aprender de cada proyecto y seguir creciendo, contribuyendo al desarrollo y evolución de esta apasionante área de la tecnología.',
    },
    skills: {
      title: 'Habilidades',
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
        "Lucas Gutierrez's portfolio, Full Stack web developer: projects built with Angular, NestJS, Node.js and React.",
    },
    header: {
      brand: 'Portfolio',
      nav: {
        about: 'About',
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
      paragraph:
        "I enjoy turning ideas into functional, well-designed digital solutions. As a web developer, I focus on building applications that are intuitive, efficient, and appealing to the user. Every project is a chance to improve and find the balance between creativity and technical performance. I enjoy taking on new challenges and learning technologies that bring real value to the projects I work on. My goal is simple: build solutions that fulfill their purpose effectively and are well executed. I want to keep learning from every project and keep growing, contributing to the development and evolution of this exciting area of technology.",
    },
    skills: {
      title: 'Skills',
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

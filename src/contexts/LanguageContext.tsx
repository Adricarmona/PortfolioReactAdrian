import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  es: {
    // Navbar
    'nav.home': 'Inicio',
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.education': 'Estudios',
    'nav.testimonials': 'Testimonios',
    'nav.contact': 'Contacto',
    'a11y.language': 'Cambiar idioma',
    'a11y.theme': 'Cambiar tema',
    'a11y.openMenu': 'Abrir menú',
    'a11y.closeMenu': 'Cerrar menú',
    'a11y.email': 'Correo',
    
    // Hero
    'hero.greeting': '¡Hola! Soy',
    'hero.role': 'Desarrollador Full Stack',
    'hero.description': 'Desarrollador especializado en .NET y Angular, con experiencia en Java, Kotlin, Python, Rust y JavaScript. Apasionado por crear soluciones robustas y escalables.',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.contact': 'Contactar',
    
    // About
    'about.title': 'Sobre mí',
    'about.subtitle': 'Conoce más sobre mi trayectoria',
    'about.description': 'Soy un desarrollador full stack con experiencia en desarrollo backend con .NET y frontend con Angular. También he trabajado en desarrollo móvil con Java y Kotlin en Android Studio, y he explorado tecnologías como FastAPI con Python, Rust y JavaScript. Me apasiona aprender tecnologías y crear proyectos.',
    'about.experience.title': 'Experiencia',
    'about.experience.value': '1+ año',
    'about.projects.title': 'Proyectos',
    'about.projects.value': '5+',
    'about.technologies.title': 'Tecnologías',
    'about.technologies.value': '10+',

    // Experience
    'experience.title': 'Experiencia',
    'experience.subtitle': 'Mi trayectoria profesional',

    'experience1.role': 'Desarrollador de aplicaciones junior, administrador de sistemas y soporte técnico',
    'experience1.company': 'Pangea Gestión',
    'experience1.period': 'dic 2025 - actualidad',
    'experience1.location': 'Málaga, España · Presencial',
    'experience1.description': 'Desarrollo de aplicaciones en el equipo de Pangea para Pangea Vida Plena. Soporte técnico a usuarios de Pangea y del equipo Sidi, además de administración de sistemas. Trabajo con Windev y WLanguage.',

    'experience2.role': 'Becario de desarrollo de programas',
    'experience2.company': 'Hispasec',
    'experience2.period': 'ene 2025 - jun 2025',
    'experience2.location': 'Málaga, España · Presencial',
    'experience2.description': 'Prácticas de 6 meses en el equipo de desarrollo de software de Hispasec.',

    'experience3.role': 'Becario de desarrollo de programas',
    'experience3.company': 'Hispasec',
    'experience3.period': 'mar 2024 - may 2024',
    'experience3.location': 'Málaga, España · Presencial',
    'experience3.description': 'Prácticas de 3 meses de desarrollo de programas, trabajando con Android Studio y GIMP.',

    'experience4.role': 'Técnico de mantenimiento',
    'experience4.company': 'ANOVO',
    'experience4.period': 'sept 2022 - dic 2022',
    'experience4.location': 'Málaga, España',
    'experience4.description': 'Prácticas de mantenimiento y reparación de equipos informáticos.',
    
    // Projects
    'projects.title': 'Proyectos Destacados',
    'projects.subtitle': 'Algunos de mis trabajos destacados',
    'projects.filter.all': 'Todos',
    'projects.demo': 'Ver demo',
    'projects.code': 'Ver código',
    
    // electro speed
    'project1.description': 'Un e-comerse hecho con .net y angular, teniendo Ia, blockchain, pasarela de pago con stripe, autenticacion con JWT y base de datos MySql.',
    
    // Imploding Racoons
    'project2.description': 'Juego movil y web inspirado en exploding kittens, de manera que la web sea la mesa donde se conecten todas las aplicaciones para jugar en ella, siendo cada aplicacion un jugador y la web el host de la partida.',
    
    // EcoRing
    'project3.description': 'Aplicacion movil desarrollada con Kotlin y jetpack compose, pensada en vender llantas de vehiculos usando, dataStore, retrofit y viewModel entre otras.',
    
    // PokeApi
    'project4.description': 'Frontend hecho con HTML, CSS, y JavaScript, consumiendo una API REST de pokemon publica.',
    
    // Rust Gasolina Calculo
    'project5.description': 'Una sencilla aplicación de línea de comandos desarrollada en Rust que calcula si es más económico repostar con gasolina o alcohol según sus precios.',

    // Skills
    'skills.title': 'Habilidades Técnicas',
    'skills.subtitle': 'Tecnologías con las que trabajo',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.mobile': 'Móvil',
    'skills.tools': 'Herramientas',
    
    // Education
    'education.title': 'Formación y Certificaciones',
    'education.subtitle': 'Mi trayectoria académica',
    'education.training.title': 'Formación',
    'education.certifications.title': 'Certificaciones',
    
    'education1.title': 'CFGM Sistemas microinformáticos y redes',
    'education1.institution': 'IES FP Campanillas',
    'education1.period': '2019 - 2022',
    'education1.description': 'FP donde aprendí sobre hardware, software, programación, redes y mantenimiento de equipos informáticos.',
    
    'education2.title': 'Curso de JavaScript para principiantes',
    'education2.institution': 'OpenWebinars',
    'education2.period': '2022',
    'education2.description': 'Certificación de JavaScript, cubriendo desde lo básico hasta conceptos intermedios.',
    
    'education3.title': 'CFGS Desarrollo de aplicaciones multiplataforma',
    'education3.institution': 'CPIFP Alan Turing',
    'education3.period': '2023 - 2025',
    'education3.description': 'FP centrado en desarrollo de aplicaciones móviles y de escritorio, aprendiendo lenguajes como Java, C#, Kotlin, Typescript, Python, entre otros. y Frameworks como .NET, Angular. También aprendí sobre bases de datos, UX/UI y metodologías ágiles. Poniendolo a prueba con varios proyectos creados en este mismo centro y de manera personal. Aprendiendo a trabajar en equipo, liderarlos y a gestionar proyectos. ',

    'education4.title': 'Cloud Foundations',
    'education4.institution': 'AWS Academy',
    'education4.period': '2024',
    'education4.description': 'Certificación en fundamentos de la nube de AWS.',
    
    'education5.title': 'Cloud Operations',
    'education5.institution': 'AWS Academy',
    'education5.period': '2026',
    'education5.description': 'Certificación en operaciones y gestión de recursos en la nube de AWS.',

    'education6.title': 'Machine Learning Foundations',
    'education6.institution': 'AWS Academy',
    'education6.period': '2026',
    'education6.description': 'Certificación en fundamentos de machine learning y analítica aplicada en AWS.',

    'education7.title': 'Generative AI Foundations',
    'education7.institution': 'AWS Academy',
    'education7.period': '2026',
    'education7.description': 'Certificación en fundamentos de inteligencia artificial generativa y sus aplicaciones prácticas en la nube.',

    'education8.title': 'Curso de Python3 desde cero',
    'education8.institution': 'OpenWebinars',
    'education8.period': '2024',
    'education8.description': 'Certificación en fundamentos de Python3.',

    'education9.title': 'Curso de SOLID y patrones de diseño',
    'education9.institution': 'OpenWebinars',
    'education9.period': '2025',
    'education9.description': 'Certificación en principios SOLID y patrones de diseño de software.',

    'education10.title': 'Curso de Especialización de FP en Inteligencia Artificial y Big Data',
    'education10.institution': 'MEDAC',
    'education10.period': 'feb 2026 - jun 2026',
    'education10.description': 'Formación especializada en inteligencia artificial y big data, enfocada en análisis de datos, aprendizaje automático y tecnologías actuales del sector.',

    'education11.title': 'Programación',
    'education11.institution': '42 Málaga',
    'education11.period': '2023',
    'education11.description': 'Programa intensivo de programación basado en proyectos y aprendizaje entre iguales.',

    'education12.title': 'Educación Secundaria Obligatoria (ESO)',
    'education12.institution': 'IES Valle del Azahar',
    'education12.period': '2015 - 2020',
    'education12.description': 'Titulación de Educación Secundaria Obligatoria.',

    'education13.title': 'Curso de iniciación al desarrollo con IA',
    'education13.institution': 'BIG school',
    'education13.period': '2026',
    'education13.description': 'Curso de introducción al desarrollo de software con inteligencia artificial y Claude Code.',

    'education14.title': 'Aptis ESOL International Certificate B2',
    'education14.institution': 'British Council',
    'education14.period': '2023',
    'education14.description': 'Certificado oficial de nivel B2 de inglés.',

    // Testimonials
    'testimonials.title': 'Testimonios',
    'testimonials.subtitle': 'Lo que dicen sobre mi trabajo',

    'testimonial1.text': 'Estoy convencido de que Adrián sabrá aportar valor a cualquier equipo de desarrollo backend en el que se integre, contribuyendo tanto en el plano técnico como en el humano.',
    'testimonial1.author': 'Luciano Miguel Tobaria',
    'testimonial1.role': 'Director PMO Hispasec',
    
    // Contact
    'contact.title': 'Contacto',
    'contact.subtitle': '¿Tienes un proyecto en mente? ¡Hablemos!',
    'contact.info.title': 'Información de contacto',
    'contact.info.description': 'Estoy disponible para full-time. No dudes en contactarme.',
    'contact.email': 'Email',
    'contact.phone': 'Teléfono',
    'contact.location': 'Ubicación',
    'contact.location.value': 'Málaga - España',
    'contact.download.cv': 'Abrir CV en Drive',
    'contact.form.name': 'Nombre',
    'contact.form.name.placeholder': 'Tu nombre',
    'contact.form.email': 'Email',
    'contact.form.email.placeholder': 'tu@email.com',
    'contact.form.message': 'Mensaje',
    'contact.form.message.placeholder': 'Cuéntame sobre tu proyecto...',
    'contact.form.submit': 'Enviar mensaje',
    'contact.form.success.title': '¡Mensaje enviado!',
    'contact.form.success.description': 'Gracias por contactarme. Te responderé pronto.',
    
    // Footer
    'footer.text': 'Hecho con',
    'footer.rights': 'Todos los derechos reservados.',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'a11y.language': 'Switch language',
    'a11y.theme': 'Switch theme',
    'a11y.openMenu': 'Open menu',
    'a11y.closeMenu': 'Close menu',
    'a11y.email': 'Email',
    
    // Hero
    'hero.greeting': 'Hi! I\'m',
    'hero.role': 'Full Stack Developer',
    'hero.description': 'Developer specialized in .NET and Angular, with experience in Java, Kotlin, Python, Rust, and JavaScript. Passionate about creating robust and scalable solutions.',
    'hero.cta.projects': 'View projects',
    'hero.cta.contact': 'Contact me',
    
    // About
    'about.title': 'About Me',
    'about.subtitle': 'Learn more about my journey',
    'about.description': "I'm a full stack developer with experience in backend development with .NET and frontend with Angular. I've also worked on mobile development with Java and Kotlin in Android Studio, and explored technologies like FastAPI with Python, Rust, and JavaScript. I'm passionate about learning new technologies and creating projects.",
    'about.experience.title': 'Experience',
    'about.experience.value': '1+ year',
    'about.projects.title': 'Projects',
    'about.projects.value': '5+',
    'about.technologies.title': 'Technologies',
    'about.technologies.value': '10+',

    // Experience
    'experience.title': 'Experience',
    'experience.subtitle': 'My professional journey',

    'experience1.role': 'Junior Application Developer, Systems Administrator and Technical Support',
    'experience1.company': 'Pangea Gestión',
    'experience1.period': 'Dec 2025 - Present',
    'experience1.location': 'Málaga, Spain · On-site',
    'experience1.description': 'Application development on the Pangea team for Pangea Vida Plena. Technical support for Pangea users and the Sidi team, as well as systems administration. Working with Windev and WLanguage.',

    'experience2.role': 'Software Development Intern',
    'experience2.company': 'Hispasec',
    'experience2.period': 'Jan 2025 - Jun 2025',
    'experience2.location': 'Málaga, Spain · On-site',
    'experience2.description': 'Six-month internship on Hispasec\'s software development team.',

    'experience3.role': 'Software Development Intern',
    'experience3.company': 'Hispasec',
    'experience3.period': 'Mar 2024 - May 2024',
    'experience3.location': 'Málaga, Spain · On-site',
    'experience3.description': 'Three-month internship in software development, working with Android Studio and GIMP.',

    'experience4.role': 'Maintenance Technician',
    'experience4.company': 'ANOVO',
    'experience4.period': 'Sep 2022 - Dec 2022',
    'experience4.location': 'Málaga, Spain',
    'experience4.description': 'Internship in computer equipment maintenance and repair.',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Some of my recent work',
    'projects.filter.all': 'All',
    'projects.demo': 'View demo',
    'projects.code': 'View code',
    
    // electro speed
    'project1.description': 'Un e-comerse hecho con .net y angular, teniendo Ia, blockchain, pasarela de pago con stripe, autenticacion con JWT y base de datos MySql.',
    
    // Imploding Racoons
    'project2.description': 'Mobile and web game inspired by Exploding Kittens, where the website acts as the table connecting all apps to play together, each app being a player and the website hosting the game.',
    
    // EcoRing
    'project3.description': 'Mobile application developed with Kotlin and Jetpack Compose, designed for selling vehicle tires using DataStore, Retrofit, ViewModel, among others.',
    
    // PokeApi
    'project4.description': 'Frontend built with HTML, CSS, and JavaScript, consuming a public Pokémon REST API.',
    
    // Rust Gasolina Calculo
    'project5.description': 'A simple command-line application developed in Rust that calculates whether it is more economical to refuel with gasoline or alcohol based on their prices.',

    // Skills
    'skills.title': 'Technical Skills',
    'skills.subtitle': 'Technologies I work with',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.mobile': 'Mobile',
    'skills.tools': 'Tools',
    
    // Education
    'education.title': 'Education and Certifications',
    'education.subtitle': 'My academic journey',
    'education.training.title': 'Education',
    'education.certifications.title': 'Certifications',
    
    'education1.title': 'Intermediate Vocational Training in Microcomputer Systems and Networks',
    'education1.institution': 'CPIFP Alan Turing',
    'education1.period': '2019 - 2022',
    'education1.description': 'Vocational training where I learned about hardware, software, programming, networks, and computer maintenance.',
    
    'education2.title': 'JavaScript Course for Beginners',
    'education2.institution': 'OpenWebinars',
    'education2.period': '2022',
    'education2.description': 'JavaScript certification, covering basics to intermediate concepts.',
    
    'education3.title': 'Advanced Vocational Training in Multiplatform Application Development',
    'education3.institution': 'CPIFP Alan Turing',
    'education3.period': '2023 - 2025',
    'education3.description': 'Vocational training focused on mobile and desktop application development, learning languages such as Java, C#, Kotlin, Typescript, Python, among others, and frameworks like .NET and Angular. I also learned about databases, UX/UI, and agile methodologies, putting it into practice with several projects created at the center and personally. Learned to work in teams, lead them, and manage projects.',
    
    'education4.title': 'Cloud Foundations',
    'education4.institution': 'AWS Academy',
    'education4.period': '2024',
    'education4.description': 'Certification in AWS cloud fundamentals.',
    
    'education5.title': 'Cloud Operations',
    'education5.institution': 'AWS Academy',
    'education5.period': '2026',
    'education5.description': 'Certification in cloud operations and AWS resource management.',

    'education6.title': 'Machine Learning Foundations',
    'education6.institution': 'AWS Academy',
    'education6.period': '2026',
    'education6.description': 'Certification in machine learning foundations and applied analytics on AWS.',

    'education7.title': 'Generative AI Foundations',
    'education7.institution': 'AWS Academy',
    'education7.period': '2026',
    'education7.description': 'Certification in generative AI fundamentals and practical cloud applications.',

    'education8.title': 'Python3 Course from Scratch',
    'education8.institution': 'OpenWebinars',
    'education8.period': '2024',
    'education8.description': 'Certification in Python3 fundamentals.',
    
    'education9.title': 'SOLID Principles and Design Patterns Course',
    'education9.institution': 'OpenWebinars',
    'education9.period': '2025',
    'education9.description': 'Certification in SOLID principles and software design patterns.',

    'education10.title': 'Specialization Course in Artificial Intelligence and Big Data',
    'education10.institution': 'MEDAC',
    'education10.period': 'Feb 2026 - Jun 2026',
    'education10.description': 'Specialized training in artificial intelligence and big data, focused on data analysis, machine learning, and current technologies in the sector.',

    'education11.title': 'Computer Programming',
    'education11.institution': '42 Málaga',
    'education11.period': '2023',
    'education11.description': 'Intensive project-based programming program built on peer-to-peer learning.',

    'education12.title': 'Compulsory Secondary Education (ESO)',
    'education12.institution': 'IES Valle del Azahar',
    'education12.period': '2015 - 2020',
    'education12.description': 'Compulsory secondary education qualification.',

    'education13.title': 'Introduction to AI-Assisted Development Course',
    'education13.institution': 'BIG school',
    'education13.period': '2026',
    'education13.description': 'Introductory course on software development with artificial intelligence and Claude Code.',

    'education14.title': 'Aptis ESOL International Certificate B2',
    'education14.institution': 'British Council',
    'education14.period': '2023',
    'education14.description': 'Official B2 English level certificate.',

    // Testimonials
    'testimonials.title': 'Testimonials',
    'testimonials.subtitle': 'What people say about my work',
    
    'testimonial1.text': 'I\'m convinced that Adrián will bring value to any backend development team he joins, contributing both technically and personally.',
    'testimonial1.author': 'Luciano Miguel Tobaria',
    'testimonial1.role': 'Director PMO Hispasec',
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Have a project in mind? Let\'s talk!',
    'contact.info.title': 'Contact Information',
    'contact.info.description': 'I\'m available for full-time opportunities. Feel free to contact me.',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.location.value': 'Malaga - Spain',
    'contact.download.cv': 'Open CV in Drive',
    'contact.form.name': 'Name',
    'contact.form.name.placeholder': 'Your name',
    'contact.form.email': 'Email',
    'contact.form.email.placeholder': 'your@email.com',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Tell me about your project...',
    'contact.form.submit': 'Send message',
    'contact.form.success.title': 'Message sent!',
    'contact.form.success.description': 'Thanks for contacting me. I\'ll reply soon.',
    
    // Footer
    'footer.text': 'Made with',
    'footer.rights': 'All rights reserved.',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('es');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.es] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

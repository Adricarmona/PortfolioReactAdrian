import { createContext, useContext, useState, ReactNode } from 'react';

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
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.education': 'Estudios',
    'nav.testimonials': 'Testimonios',
    'nav.contact': 'Contacto',
    
    // Hero
    'hero.greeting': '¡Hola! Soy',
    'hero.role': 'Desarrollador Full Stack',
    'hero.description': 'Desarrollador especializado en .NET y Angular, con experiencia en Java, Kotlin, Python, Rust y JavaScript. Apasionado por crear soluciones robustas y escalables.',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.contact': 'Contactar',
    
    // About
    'about.title': 'Sobre mí',
    'about.subtitle': 'Conoce más sobre mi trayectoria',
    'about.description': 'Soy un desarrollador full stack con experiencia en desarrollo backend con .NET y frontend con Angular. También he trabajado en desarrollo móvil con Java y Kotlin en Android Studio, y he explorado tecnologías como FastAPI con Python, Rust y JavaScript. Me apasiona aprender nuevas tecnologías y crear soluciones eficientes.',
    'about.experience.title': 'Experiencia',
    'about.experience.value': '3+ años',
    'about.projects.title': 'Proyectos',
    'about.projects.value': '20+',
    'about.technologies.title': 'Tecnologías',
    'about.technologies.value': '10+',
    
    // Projects
    'projects.title': 'Proyectos Destacados',
    'projects.subtitle': 'Algunos de mis trabajos recientes',
    'projects.filter.all': 'Todos',
    'projects.demo': 'Ver demo',
    'projects.code': 'Ver código',
    
    // Project 1
    'project1.title': 'API REST E-commerce',
    'project1.description': 'API completa para plataforma de e-commerce con .NET Core, autenticación JWT y base de datos SQL Server.',
    
    // Project 2
    'project2.title': 'Sistema de Gestión Angular',
    'project2.description': 'Aplicación SPA con Angular para gestión empresarial, con dashboard interactivo y reportes en tiempo real.',
    
    // Project 3
    'project3.title': 'App Móvil Android',
    'project3.description': 'Aplicación nativa Android desarrollada con Kotlin, integración con Firebase y Material Design.',
    
    // Project 4
    'project4.title': 'API FastAPI Python',
    'project4.description': 'API de alto rendimiento con FastAPI, PostgreSQL y documentación automática con Swagger.',
    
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
    
    'education1.title': 'Ingeniería en Sistemas',
    'education1.institution': 'Universidad Tecnológica',
    'education1.period': '2018 - 2022',
    'education1.description': 'Especialización en desarrollo de software y arquitectura de sistemas.',
    
    'education2.title': 'Certificación .NET',
    'education2.institution': 'Microsoft',
    'education2.period': '2022',
    'education2.description': 'Certificación oficial en desarrollo con .NET Core y ASP.NET.',
    
    'education3.title': 'Angular Avanzado',
    'education3.institution': 'Udemy',
    'education3.period': '2023',
    'education3.description': 'Curso especializado en Angular, RxJS y arquitectura de aplicaciones.',
    
    'education4.title': 'Desarrollo Android',
    'education4.institution': 'Google',
    'education4.period': '2023',
    'education4.description': 'Certificación en desarrollo de aplicaciones Android con Kotlin.',
    
    // Testimonials
    'testimonials.title': 'Testimonios',
    'testimonials.subtitle': 'Lo que dicen sobre mi trabajo',
    
    'testimonial1.text': 'Adrián es un excelente desarrollador. Su dominio de .NET y Angular es impresionante, siempre entrega código limpio y bien estructurado.',
    'testimonial1.author': 'María García',
    'testimonial1.role': 'Tech Lead',
    
    'testimonial2.text': 'Trabajar con Adrián fue genial. Su capacidad para adaptarse a diferentes tecnologías y resolver problemas complejos es notable.',
    'testimonial2.author': 'Carlos Rodríguez',
    'testimonial2.role': 'Project Manager',
    
    'testimonial3.text': 'Adrián tiene gran capacidad técnica y actitud proactiva. Siempre busca la mejor solución y es un gran compañero de equipo.',
    'testimonial3.author': 'Laura Martínez',
    'testimonial3.role': 'Senior Developer',
    
    // Contact
    'contact.title': 'Contacto',
    'contact.subtitle': '¿Tienes un proyecto en mente? ¡Hablemos!',
    'contact.info.title': 'Información de contacto',
    'contact.info.description': 'Estoy disponible para oportunidades freelance y full-time. No dudes en contactarme para discutir tu proyecto.',
    'contact.email': 'Email',
    'contact.phone': 'Teléfono',
    'contact.location': 'Ubicación',
    'contact.location.value': 'España',
    'contact.download.cv': 'Descargar CV (PDF)',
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
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.greeting': 'Hi! I\'m',
    'hero.role': 'Full Stack Developer',
    'hero.description': 'Developer specialized in .NET and Angular, with experience in Java, Kotlin, Python, Rust, and JavaScript. Passionate about creating robust and scalable solutions.',
    'hero.cta.projects': 'View projects',
    'hero.cta.contact': 'Contact me',
    
    // About
    'about.title': 'About Me',
    'about.subtitle': 'Learn more about my journey',
    'about.description': 'I\'m a full stack developer with experience in backend development with .NET and frontend with Angular. I\'ve also worked on mobile development with Java and Kotlin in Android Studio, and explored technologies like FastAPI with Python, Rust, and JavaScript. I\'m passionate about learning new technologies and creating efficient solutions.',
    'about.experience.title': 'Experience',
    'about.experience.value': '3+ years',
    'about.projects.title': 'Projects',
    'about.projects.value': '20+',
    'about.technologies.title': 'Technologies',
    'about.technologies.value': '10+',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Some of my recent work',
    'projects.filter.all': 'All',
    'projects.demo': 'View demo',
    'projects.code': 'View code',
    
    // Project 1
    'project1.title': 'E-commerce REST API',
    'project1.description': 'Complete API for e-commerce platform with .NET Core, JWT authentication, and SQL Server database.',
    
    // Project 2
    'project2.title': 'Angular Management System',
    'project2.description': 'SPA application with Angular for business management, featuring interactive dashboard and real-time reports.',
    
    // Project 3
    'project3.title': 'Android Mobile App',
    'project3.description': 'Native Android application developed with Kotlin, Firebase integration, and Material Design.',
    
    // Project 4
    'project4.title': 'FastAPI Python API',
    'project4.description': 'High-performance API with FastAPI, PostgreSQL, and automatic documentation with Swagger.',
    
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
    
    'education1.title': 'Systems Engineering',
    'education1.institution': 'Technology University',
    'education1.period': '2018 - 2022',
    'education1.description': 'Specialization in software development and systems architecture.',
    
    'education2.title': '.NET Certification',
    'education2.institution': 'Microsoft',
    'education2.period': '2022',
    'education2.description': 'Official certification in .NET Core and ASP.NET development.',
    
    'education3.title': 'Advanced Angular',
    'education3.institution': 'Udemy',
    'education3.period': '2023',
    'education3.description': 'Specialized course in Angular, RxJS, and application architecture.',
    
    'education4.title': 'Android Development',
    'education4.institution': 'Google',
    'education4.period': '2023',
    'education4.description': 'Certification in Android app development with Kotlin.',
    
    // Testimonials
    'testimonials.title': 'Testimonials',
    'testimonials.subtitle': 'What people say about my work',
    
    'testimonial1.text': 'Adrián is an excellent developer. His mastery of .NET and Angular is impressive, always delivering clean and well-structured code.',
    'testimonial1.author': 'María García',
    'testimonial1.role': 'Tech Lead',
    
    'testimonial2.text': 'Working with Adrián was great. His ability to adapt to different technologies and solve complex problems is remarkable.',
    'testimonial2.author': 'Carlos Rodríguez',
    'testimonial2.role': 'Project Manager',
    
    'testimonial3.text': 'Adrián has great technical ability and proactive attitude. He always seeks the best solution and is a great team player.',
    'testimonial3.author': 'Laura Martínez',
    'testimonial3.role': 'Senior Developer',
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Have a project in mind? Let\'s talk!',
    'contact.info.title': 'Contact Information',
    'contact.info.description': 'I\'m available for freelance and full-time opportunities. Feel free to contact me to discuss your project.',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.location.value': 'Spain',
    'contact.download.cv': 'Download CV (PDF)',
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

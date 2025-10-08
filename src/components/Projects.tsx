import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

const Projects = () => {
  const { t } = useLanguage();
  const [selectedTech, setSelectedTech] = useState<string>('all');

  const projects = [
    {
      title: "Electro Speed",
      description: t('project1.description'),
      image: 'https://github.com/Adricarmona/ElectroSpeed-ECommerce/blob/main/Imagenes/Captura%20de%20pantalla%202025-10-08%20112325.png?raw=true',
      tech: ['.NET Core', 'MySql', 'JWT', 'C#', 'Angular', 'TypeScript', 'Stripe', 'AI', 'Blockchain', 'e-commerce', 'swagger'],
      github: 'https://github.com/Adricarmona/ElectroSpeed-ECommerce',
      demo: 'https://electro-speed.vercel.app/'
    },
    {
      title: "Imploding Racoons",
      description: t('project2.description'),
      image: 'https://raw.githubusercontent.com/Adricarmona/TFG_ImplodingRacoon/refs/heads/main/recursosReadme/menu.png',
      tech: ['.NET Core', 'MySql', 'JWT', 'C#', 'Angular', 'TypeScript', 'WebSocket', 'Mobile', 'Game', 'Kotlin', 'Android', 'Material', 'Foro'],
      github: 'https://github.com/Adricarmona/TFG_ImplodingRacoon?tab=readme-ov-file',
      demo: 'https://imploding-racoons.vercel.app/'
    },
    {
      title: "EcoRing",
      description: t('project3.description'),
      image: 'https://github.com/Adricarmona/ProyectoMoviles/blob/main/Captura%20de%20pantalla%202024-11-05%20233956.png?raw=true',
      tech: ['Kotlin', 'Android', 'Jetpack Compose', 'Material', 'DataStore', 'Retrofit', 'ViewModel', 'Mobile'],
      github: 'https://github.com/Adricarmona/ProyectoMoviles/tree/main',
      demo: 'https://github.com/Adricarmona/ProyectoMoviles/tree/main'
    },
    {
      title: "PokeApi",
      description: t('project4.description'),
      image: 'https://github.com/Adricarmona/PokemonApi/blob/main/image.png?raw=true',
      tech: ['Html', 'CSS', 'JavaScript', 'Responsive'],
      github: 'https://github.com/Adricarmona/PokemonApi?tab=readme-ov-file',
      demo: 'https://adricarmona.github.io/PokemonApi/'
    },
    {
      title: "RustGasolinaCalculo",
      description: t('project5.description'),
      image: 'https://raw.githubusercontent.com/Adricarmona/RustGasolinaCalculo/refs/heads/master/Imagenes/Captura%20de%20pantalla%202025-09-26%20141321.png',
      tech: ['Rust'],
      github: 'https://github.com/Adricarmona/RustGasolinaCalculo',
      demo: 'https://github.com/Adricarmona/RustGasolinaCalculo'
    }
  ];

  const allTechs = ['all', ...Array.from(new Set(projects.flatMap(p => p.tech)))];

  const filteredProjects = selectedTech === 'all' 
    ? projects 
    : projects.filter(p => p.tech.includes(selectedTech));

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('projects.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Tech filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {allTechs.map((tech) => (
              <Button
                key={tech}
                variant={selectedTech === tech ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTech(tech)}
                className="capitalize"
              >
                {tech === 'all' ? t('projects.filter.all') : tech}
              </Button>
            ))}
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover-lift">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <Badge key={i} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        {t('projects.code')}
                      </a>
                    </Button>
                    <Button size="sm" asChild className="flex-1">
                      <a href={project.demo}>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        {t('projects.demo')}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const [selectedTech, setSelectedTech] = useState<string>('all');

  const projects = [
    {
      title: 'API REST E-commerce',
      description: 'Sistema completo de e-commerce con autenticación, gestión de productos, carrito de compras y procesamiento de pagos.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=400&fit=crop',
      tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
      github: 'https://github.com/juanperezdev/ecommerce-api',
      demo: '#'
    },
    {
      title: 'Sistema de Login JWT',
      description: 'Sistema de autenticación robusto con JWT, refresh tokens, verificación por email y recuperación de contraseña.',
      image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=800&h=400&fit=crop',
      tech: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
      github: 'https://github.com/juanperezdev/jwt-auth',
      demo: '#'
    },
    {
      title: 'Dashboard con MongoDB',
      description: 'Panel administrativo con métricas en tiempo real, gestión de usuarios y visualización de datos.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      tech: ['Node.js', 'Express', 'MongoDB', 'Docker'],
      github: 'https://github.com/juanperezdev/dashboard-api',
      demo: '#'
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
            <h2 className="text-4xl md:text-5xl font-bold">Proyectos</h2>
            <p className="text-xl text-muted-foreground">
              Algunos de mis trabajos recientes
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
                {tech}
              </Button>
            ))}
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        GitHub
                      </a>
                    </Button>
                    <Button size="sm" asChild className="flex-1">
                      <a href={project.demo}>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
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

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
      title: t('project1.title'),
      description: t('project1.description'),
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=400&fit=crop',
      tech: ['.NET Core', 'SQL Server', 'JWT', 'C#'],
      github: 'https://github.com/Adricarmona',
      demo: '#'
    },
    {
      title: t('project2.title'),
      description: t('project2.description'),
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      tech: ['Angular', 'TypeScript', 'RxJS', 'Material'],
      github: 'https://github.com/Adricarmona',
      demo: '#'
    },
    {
      title: t('project3.title'),
      description: t('project3.description'),
      image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&h=400&fit=crop',
      tech: ['Kotlin', 'Android', 'Firebase', 'Material'],
      github: 'https://github.com/Adricarmona',
      demo: '#'
    },
    {
      title: t('project4.title'),
      description: t('project4.description'),
      image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=800&h=400&fit=crop',
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'Swagger'],
      github: 'https://github.com/Adricarmona',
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

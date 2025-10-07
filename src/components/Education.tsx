import { GraduationCap, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Education = () => {
  const education = [
    {
      type: 'degree',
      title: 'Ingeniería en Sistemas',
      institution: 'Universidad Nacional',
      period: '2019 - 2023',
      description: 'Especialización en desarrollo de software y arquitectura de sistemas'
    },
    {
      type: 'certification',
      title: 'Node.js - The Complete Guide',
      institution: 'Udemy',
      period: '2023',
      description: 'Curso completo sobre desarrollo backend con Node.js, Express y MongoDB'
    },
    {
      type: 'certification',
      title: 'Docker & Kubernetes',
      institution: 'Coursera',
      period: '2023',
      description: 'Certificación en contenedorización y orquestación de aplicaciones'
    },
    {
      type: 'certification',
      title: 'PostgreSQL Database Administration',
      institution: 'LinkedIn Learning',
      period: '2022',
      description: 'Administración y optimización de bases de datos PostgreSQL'
    }
  ];

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">Formación</h2>
            <p className="text-xl text-muted-foreground">
              Estudios y certificaciones
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

            <div className="space-y-8">
              {education.map((item, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-8 top-8 w-px h-full bg-border hidden md:block" />
                  <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-primary border-4 border-background hidden md:block" />

                  <Card className="md:ml-20 hover-lift">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          {item.type === 'degree' ? (
                            <GraduationCap className="h-6 w-6 text-primary" />
                          ) : (
                            <Award className="h-6 w-6 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-4 flex-wrap">
                            <div>
                              <h3 className="font-semibold text-lg">{item.title}</h3>
                              <p className="text-muted-foreground">{item.institution}</p>
                            </div>
                            <span className="text-sm text-muted-foreground">{item.period}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

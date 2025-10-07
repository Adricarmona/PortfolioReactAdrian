import { Code2, Database, Server, Container } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const stack = [
    { icon: Code2, name: 'Node.js', desc: 'Runtime principal' },
    { icon: Server, name: 'Express', desc: 'Framework web' },
    { icon: Database, name: 'MongoDB & PostgreSQL', desc: 'Bases de datos' },
    { icon: Container, name: 'Docker', desc: 'Contenedorización' },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">Sobre mí</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Desarrollador backend apasionado por crear soluciones eficientes y escalables
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 slide-up">
              <p className="text-muted-foreground leading-relaxed">
                Soy un desarrollador backend junior con experiencia en la creación de APIs RESTful, 
                gestión de bases de datos y desarrollo de arquitecturas escalables. Me especializo 
                en tecnologías modernas como Node.js, Express y Docker.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Mi enfoque está en escribir código limpio, mantener las mejores prácticas y 
                aprender constantemente nuevas tecnologías para mejorar mis habilidades.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stack.map((tech, index) => (
                <Card key={index} className="hover-lift">
                  <CardContent className="p-6 space-y-2">
                    <tech.icon className="h-8 w-8 text-primary" />
                    <h3 className="font-semibold">{tech.name}</h3>
                    <p className="text-sm text-muted-foreground">{tech.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

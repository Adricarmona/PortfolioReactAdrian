import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Lenguajes',
      skills: ['JavaScript', 'TypeScript', 'Python', 'SQL']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'GraphQL']
    },
    {
      title: 'Bases de Datos',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis']
    },
    {
      title: 'DevOps & Tools',
      skills: ['Docker', 'Git', 'Linux', 'Postman', 'JWT']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">Habilidades</h2>
            <p className="text-xl text-muted-foreground">
              Tecnologías y herramientas que domino
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <Card key={index} className="hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <Badge 
                        key={i} 
                        variant="secondary" 
                        className="text-sm px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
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

export default Skills;

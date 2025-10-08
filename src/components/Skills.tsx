import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const Skills = () => {
  const { t } = useLanguage();
  
  const skillCategories = [
    {
      title: t('skills.backend'),
      skills: ['.NET Core', 'C#', 'ASP.NET', 'FastAPI', 'Python', 'Rust']
    },
    {
      title: t('skills.frontend'),
      skills: ['Angular', 'TypeScript', 'JavaScript', 'React', 'HTML5', 'CSS3']
    },
    {
      title: t('skills.mobile'),
      skills: ['Kotlin', 'Java', 'Android Studio', 'Jetpack Compose', 'Material Design', 'XML']
    },
    {
      title: t('skills.tools'),
      skills: ['MySQL', 'PostgreSQL', 'Git', 'Docker', 'Visual Studio', 'VS Code', 'Postman', 'Figma', 'Swagger', 'Odoo']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('skills.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('skills.subtitle')}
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

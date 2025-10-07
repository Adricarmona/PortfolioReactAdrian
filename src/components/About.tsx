import { Code2, Database, Server, Container } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();
  
  const stack = [
    { icon: Code2, name: '.NET & Angular', desc: 'Backend & Frontend' },
    { icon: Server, name: 'Java & Kotlin', desc: 'Android Development' },
    { icon: Database, name: 'SQL Server & PostgreSQL', desc: 'Databases' },
    { icon: Container, name: 'FastAPI & Rust', desc: 'Modern Tech' },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('about.title')}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 slide-up">
              <p className="text-muted-foreground leading-relaxed">
                {t('about.description')}
              </p>
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{t('about.experience.value')}</p>
                    <p className="text-sm text-muted-foreground">{t('about.experience.title')}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{t('about.projects.value')}</p>
                    <p className="text-sm text-muted-foreground">{t('about.projects.title')}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{t('about.technologies.value')}</p>
                    <p className="text-sm text-muted-foreground">{t('about.technologies.title')}</p>
                  </CardContent>
                </Card>
              </div>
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

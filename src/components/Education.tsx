import { GraduationCap, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const Education = () => {
  const { t } = useLanguage();
  
  const education = [
    {
      type: 'degree',
      title: t('education1.title'),
      institution: t('education1.institution'),
      period: t('education1.period'),
      description: t('education1.description')
    },
    {
      type: 'certification',
      title: t('education2.title'),
      institution: t('education2.institution'),
      period: t('education2.period'),
      description: t('education2.description')
    },
    {
      type: 'degree',
      title: t('education3.title'),
      institution: t('education3.institution'),
      period: t('education3.period'),
      description: t('education3.description')
    },
    {
      type: 'certification',
      title: t('education4.title'),
      institution: t('education4.institution'),
      period: t('education4.period'),
      description: t('education4.description')
    },
    {
      type: 'certification',
      title: t('education5.title'),
      institution: t('education5.institution'),
      period: t('education5.period'),
      description: t('education5.description')
    },
    {
      type: 'certification',
      title: t('education6.title'),
      institution: t('education6.institution'),
      period: t('education6.period'),
      description: t('education6.description')
    }
  ];

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('education.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('education.subtitle')}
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

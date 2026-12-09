import { Briefcase, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const Experience = () => {
  const { t } = useLanguage();

  const experience = [
    {
      role: t('experience1.role'),
      company: t('experience1.company'),
      period: t('experience1.period'),
      location: t('experience1.location'),
      description: t('experience1.description')
    },
    {
      role: t('experience2.role'),
      company: t('experience2.company'),
      period: t('experience2.period'),
      location: t('experience2.location'),
      description: t('experience2.description')
    },
    {
      role: t('experience3.role'),
      company: t('experience3.company'),
      period: t('experience3.period'),
      location: t('experience3.location'),
      description: t('experience3.description')
    },
    {
      role: t('experience4.role'),
      company: t('experience4.company'),
      period: t('experience4.period'),
      location: t('experience4.location'),
      description: t('experience4.description')
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('experience.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('experience.subtitle')}</p>
          </div>

          <div className="relative space-y-4 pt-1">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

            {experience.map((item, index) => (
              <div key={`${item.company}-${index}`} className="relative">
                <div className="absolute left-6 top-6 w-px h-full bg-border hidden md:block" />
                <div className="absolute left-4 top-4 w-4 h-4 rounded-full bg-primary border-2 border-background hidden md:block" />

                <Card className="md:ml-12 hover-lift overflow-hidden border-l-2 border-l-primary/80">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                        <Briefcase className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div>
                            <h3 className="font-semibold text-base leading-tight">{item.role}</h3>
                            <p className="text-xs text-muted-foreground">{item.company}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{item.period}</span>
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

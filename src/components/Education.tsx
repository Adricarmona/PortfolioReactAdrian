import { GraduationCap, Award, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/contexts/LanguageContext';

const Education = () => {
  const { t } = useLanguage();

  const education = [
    {
      type: 'degree',
      title: t('education10.title'),
      institution: t('education10.institution'),
      period: t('education10.period'),
      description: t('education10.description')
    },
    {
      type: 'degree',
      title: t('education3.title'),
      institution: t('education3.institution'),
      period: t('education3.period'),
      description: t('education3.description')
    },
    {
      type: 'degree',
      title: t('education11.title'),
      institution: t('education11.institution'),
      period: t('education11.period'),
      description: t('education11.description')
    },
    {
      type: 'degree',
      title: t('education1.title'),
      institution: t('education1.institution'),
      period: t('education1.period'),
      description: t('education1.description')
    },
    {
      type: 'degree',
      title: t('education12.title'),
      institution: t('education12.institution'),
      period: t('education12.period'),
      description: t('education12.description')
    },
    {
      type: 'certification',
      title: t('education13.title'),
      institution: t('education13.institution'),
      period: t('education13.period'),
      description: t('education13.description')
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
    },
    {
      type: 'certification',
      title: t('education7.title'),
      institution: t('education7.institution'),
      period: t('education7.period'),
      description: t('education7.description')
    },
    {
      type: 'certification',
      title: t('education9.title'),
      institution: t('education9.institution'),
      period: t('education9.period'),
      description: t('education9.description')
    },
    {
      type: 'certification',
      title: t('education8.title'),
      institution: t('education8.institution'),
      period: t('education8.period'),
      description: t('education8.description')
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
      title: t('education14.title'),
      institution: t('education14.institution'),
      period: t('education14.period'),
      description: t('education14.description')
    },
    {
      type: 'certification',
      title: t('education2.title'),
      institution: t('education2.institution'),
      period: t('education2.period'),
      description: t('education2.description')
    }
  ];

  const training = education.filter((item) => item.type === 'degree');
  const certifications = education.filter((item) => item.type === 'certification');

  const renderItems = (items: typeof education) => (
    <div className="relative space-y-4 pt-1">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

      {items.map((item, index) => (
        <div key={`${item.title}-${index}`} className="relative">
          <div className="absolute left-6 top-6 w-px h-full bg-border hidden md:block" />
          <div className="absolute left-4 top-4 w-4 h-4 rounded-full bg-primary border-2 border-background hidden md:block" />

          <Card className="md:ml-12 hover-lift overflow-hidden border-l-2 border-l-primary/80">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  {item.type === 'degree' ? (
                    <GraduationCap className="h-4 w-4 text-primary" />
                  ) : (
                    <Award className="h-4 w-4 text-primary" />
                  )}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h3 className="font-semibold text-base leading-tight">{item.title}</h3>
                      <p className="text-xs text-muted-foreground">{item.institution}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.period}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('education.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('education.subtitle')}
            </p>
          </div>

          <Accordion type="multiple" defaultValue={['training', 'certifications']} className="space-y-3">
            <AccordionItem value="training" className="overflow-hidden rounded-xl border bg-card/60 shadow-sm">
              <AccordionTrigger showChevron={false} className="group flex w-full items-center justify-between px-4 py-3 text-left hover:no-underline">
                <div className="flex items-center gap-3">
                  <span className="text-base font-semibold text-muted-foreground">{t('education.training.title')}</span>
                </div>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </AccordionTrigger>
              <AccordionContent className="px-3 pb-3 pt-1">
                {renderItems(training)}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="certifications" className="overflow-hidden rounded-xl border bg-card/60 shadow-sm">
              <AccordionTrigger showChevron={false} className="group flex w-full items-center justify-between px-4 py-3 text-left hover:no-underline">
                <div className="flex items-center gap-3">
                  <span className="text-base font-semibold text-muted-foreground">{t('education.certifications.title')}</span>
                </div>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </AccordionTrigger>
              <AccordionContent className="px-3 pb-3 pt-1">
                {renderItems(certifications)}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Education;

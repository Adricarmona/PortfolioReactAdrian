import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Testimonials = () => {
  const { t } = useLanguage();
  
  const testimonials = [
    {
      name: t('testimonial1.author'),
      role: t('testimonial1.role'),
      content: t('testimonial1.text'),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria'
    },
    {
      name: t('testimonial2.author'),
      role: t('testimonial2.role'),
      content: t('testimonial2.text'),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos'
    },
    {
      name: t('testimonial3.author'),
      role: t('testimonial3.role'),
      content: t('testimonial3.text'),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Laura'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('testimonials.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('testimonials.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6 space-y-4">
                  <Quote className="h-8 w-8 text-primary/20" />
                  <p className="text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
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

export default Testimonials;

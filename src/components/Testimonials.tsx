import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'María González',
      role: 'Tech Lead',
      company: 'TechCorp',
      content: 'Trabajar con Juan fue muy fácil, domina Node.js y tiene gran actitud. Su código es limpio y siempre cumple con los plazos establecidos.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria'
    },
    {
      name: 'Carlos Rodríguez',
      role: 'CTO',
      company: 'StartupXYZ',
      content: 'Juan demostró excelentes habilidades en el desarrollo de nuestra API. Su conocimiento de bases de datos y arquitectura es impresionante.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos'
    },
    {
      name: 'Ana Martínez',
      role: 'Product Manager',
      company: 'DevStudio',
      content: 'Excelente comunicación y capacidad para entender los requerimientos. Juan siempre propone soluciones eficientes y escalables.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">Testimonios</h2>
            <p className="text-xl text-muted-foreground">
              Lo que dicen quienes han trabajado conmigo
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
                        {testimonial.role} • {testimonial.company}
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

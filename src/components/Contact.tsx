import { useState } from 'react';
import { Mail, MapPin, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const Contact = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: t('contact.form.success.title'),
      description: t('contact.form.success.description'),
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'adricarmonagalvez@gmail.com',
      href: 'mailto:adricarmonagalvez@gmail.com'
    },
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '632142865',
      href: 'tel:632142865'
    },
    {
      icon: MapPin,
      label: t('contact.location'),
      value: t('contact.location.value'),
      href: null
    }
  ];

  const cvUrl = language === 'es' ? 
  'https://drive.google.com/file/d/1KyLtnQUTHLYbpRsaAdNxzd_Knct0sJCS/view?usp=sharing' : 
  'https://drive.google.com/file/d/17MnxL9NGVBLm-2fvX3PFhttcY5SsWo2C/view?usp=sharing';

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 slide-up">
            <h2 className="text-4xl md:text-5xl font-bold">{t('contact.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="grid  gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">{t('contact.info.title')}</h3>
                <p className="text-muted-foreground">
                  {t('contact.info.description')}
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card key={index}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        {info.href ? (
                          <a href={info.href} className="font-medium hover:text-primary transition-colors">
                            {info.value}
                          </a>
                        ) : (
                          <p className="font-medium">{info.value}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button asChild className="w-full" variant="outline">
                <a href={cvUrl} download>
                  {t('contact.download.cv')}
                </a>
              </Button>
            </div>
            {/* Contact Form removed */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

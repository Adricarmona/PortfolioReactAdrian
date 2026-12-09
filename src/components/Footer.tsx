import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold gradient-text">Adrián Carmona</h3>
              <p className="text-sm text-muted-foreground">
                {t('hero.role')}
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold">{t('nav.home')}</h4>
              <nav className="flex flex-col gap-2">
                {[
                  { label: t('nav.home'), href: '#home' },
                  { label: t('nav.projects'), href: '#projects' },
                  { label: t('nav.skills'), href: '#skills' },
                  { label: t('nav.contact'), href: '#contact' }
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Social */}
            <div className="space-y-4">
              <h4 className="font-semibold">{t('contact.title')}</h4>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" asChild>
                  <a href="https://github.com/Adricarmona" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href="https://www.linkedin.com/in/adriancarmonagalvez/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href="mailto:adricarmonagalvez@gmail.com" aria-label={t('a11y.email')}>
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-2">
              © {currentYear} Adrián Carmona
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

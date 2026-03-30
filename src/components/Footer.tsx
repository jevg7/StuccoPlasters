import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import logo from 'figma:asset/8fa74951d06f1bccce7f98804149508c1d6841e0.png';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img 
              src={logo} 
              alt="Stucco Plasters Corp" 
              className="h-20 w-auto mb-4"
            />
            <p className="text-accent-foreground/80 mb-6 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">{t('footer.services')}</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.service1')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.service2')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.service3')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.service4')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.service5')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.service6')}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-lg mb-4">{t('footer.resources')}</h4>
            <ul className="space-y-3">
              <li>
                <a href="#blog" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.resource1')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.resource2')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.resource3')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.resource4')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.resource5')}
                </a>
              </li>
              <li>
                <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  {t('footer.resource6')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-accent-foreground/80 text-sm leading-relaxed">
                    Av. Reforma 123, Colonia Centro<br />
                    Ciudad de México, CP 06000
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary flex-shrink-0" size={18} />
                <a
                  href="tel:+525512345678"
                  className="text-accent-foreground/80 hover:text-primary transition-colors text-sm"
                >
                  +52 55 1234 5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary flex-shrink-0" size={18} />
                <a
                  href="mailto:contacto@estucoart.com"
                  className="text-accent-foreground/80 hover:text-primary transition-colors text-sm"
                >
                  contacto@estucoart.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-accent-foreground/80 mb-2">{t('footer.schedule')}</p>
              <p className="text-sm text-accent-foreground/80">
                {t('footer.schedule.weekday')}<br />
                {t('footer.schedule.saturday')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-accent-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-accent-foreground/80 text-sm">
              © {currentYear} Stucco Plasters Corp. {t('footer.rights')}
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                {t('footer.privacy')}
              </a>
              <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                {t('footer.terms')}
              </a>
              <a href="#" className="text-accent-foreground/80 hover:text-primary transition-colors">
                {t('footer.cookies')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
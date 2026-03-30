import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import logo from 'figma:asset/8fa74951d06f1bccce7f98804149508c1d6841e0.png';
import { useLanguage } from '../contexts/LanguageContext';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-36">
          <div className="flex-shrink-0">
            <img 
              src={logo} 
              alt="Stucco Plasters Corp" 
              className="h-34 w-auto cursor-pointer py-2"
              onClick={() => scrollToSection('inicio')}
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.home')}
            </button>
            <button
              onClick={() => scrollToSection('texturas')}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.textures')}
            </button>
            <button
              onClick={() => scrollToSection('proyectos')}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.projects')}
            </button>
            <button
              onClick={() => scrollToSection('blog')}
              className="text-foreground hover:text-primary transition-colors"
            >
              {t('nav.blog')}
            </button>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle language"
            >
              <Globe size={18} />
              <span className="text-sm font-medium uppercase">{language}</span>
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
            >
              {t('nav.contact')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-foreground p-2"
              aria-label="Toggle language"
            >
              <Globe size={20} />
              <span className="text-xs font-medium uppercase">{language}</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border py-4 space-y-4">
            <button
              onClick={() => scrollToSection('inicio')}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-secondary/50 transition-colors"
            >
              {t('nav.home')}
            </button>
            <button
              onClick={() => scrollToSection('texturas')}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-secondary/50 transition-colors"
            >
              {t('nav.textures')}
            </button>
            <button
              onClick={() => scrollToSection('proyectos')}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-secondary/50 transition-colors"
            >
              {t('nav.projects')}
            </button>
            <button
              onClick={() => scrollToSection('blog')}
              className="block w-full text-left px-4 py-2 text-foreground hover:bg-secondary/50 transition-colors"
            >
              {t('nav.blog')}
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="block w-full text-left px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {t('nav.contact')}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
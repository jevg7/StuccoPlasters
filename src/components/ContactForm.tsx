import { useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function ContactForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contacto" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              <Send size={16} />
              {t('contact.badge')}
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t('contact.title')}
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8">
              {t('contact.subtitle')}
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{t('contact.phone')}</h4>
                  <p className="text-muted-foreground">+52 55 1234 5678</p>
                  <p className="text-sm text-muted-foreground">{t('contact.phone.schedule')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{t('contact.email')}</h4>
                  <p className="text-muted-foreground">contacto@estucoart.com</p>
                  <p className="text-sm text-muted-foreground">{t('contact.email.response')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{t('contact.office')}</h4>
                  <p className="text-muted-foreground">Av. Reforma 123, Colonia Centro</p>
                  <p className="text-sm text-muted-foreground">Ciudad de México, CP 06000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-card rounded-2xl shadow-xl p-8">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="bg-green-100 p-4 rounded-full mb-6">
                  <CheckCircle className="text-green-600" size={48} />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {t('contact.form.success.title')}
                </h3>
                <p className="text-muted-foreground">
                  {t('contact.form.success.message')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-foreground mb-2">
                    {t('contact.form.name')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="Juan Pérez"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-foreground mb-2">
                    {t('contact.form.email')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="juan@ejemplo.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-foreground mb-2">
                    {t('contact.form.phone')} *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="+52 55 1234 5678"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-foreground mb-2">
                    {t('contact.form.projectType')} *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  >
                    <option value="">{t('contact.form.projectType.placeholder')}</option>
                    <option value="residencial">{t('contact.form.projectType.residential')}</option>
                    <option value="comercial">{t('contact.form.projectType.commercial')}</option>
                    <option value="restauracion">{t('contact.form.projectType.restoration')}</option>
                    <option value="otro">{t('contact.form.projectType.other')}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-foreground mb-2">
                    {t('contact.form.message')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                    placeholder={t('contact.form.message.placeholder')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 font-medium"
                >
                  {t('contact.form.submit')}
                  <Send size={18} />
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  {t('contact.form.privacy')}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

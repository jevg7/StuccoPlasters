import { Shield, Award, Users, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Shield,
      titleKey: 'services.quality.title',
      descKey: 'services.quality.desc'
    },
    {
      icon: Award,
      titleKey: 'services.techniques.title',
      descKey: 'services.techniques.desc'
    },
    {
      icon: Users,
      titleKey: 'services.team.title',
      descKey: 'services.team.desc'
    },
    {
      icon: Clock,
      titleKey: 'services.delivery.title',
      descKey: 'services.delivery.desc'
    }
  ];

  return (
    <section className="py-24 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {t(service.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(service.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
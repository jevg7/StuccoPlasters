import { Hammer, Mountain, Frame, Wrench, Snowflake, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function AdditionalServices() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Hammer,
      titleKey: 'additionalServices.masonry.title',
      descKey: 'additionalServices.masonry.desc',
      imageUrl: 'https://images.unsplash.com/photo-1650753174235-7dae04cefd0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmljayUyMG1hc29ucnklMjBjb25zdHJ1Y3Rpb24lMjB3b3JrZXJ8ZW58MXx8fHwxNzcwOTM3NTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: Mountain,
      titleKey: 'additionalServices.stone.title',
      descKey: 'additionalServices.stone.desc',
      imageUrl: 'https://images.unsplash.com/photo-1762450048797-17dfe42b01d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc3RvbmUlMjB3YWxsJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc3MDkzNzU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      color: 'from-slate-600 to-gray-700'
    },
    {
      icon: Frame,
      titleKey: 'additionalServices.window.title',
      descKey: 'additionalServices.window.desc',
      imageUrl: 'https://images.unsplash.com/photo-1726041452947-c91302d15c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5kb3clMjBpbnN0YWxsYXRpb24lMjByZXBsYWNlbWVudHxlbnwxfHx8fDE3NzA5Mzc1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      color: 'from-sky-500 to-blue-600'
    },
    {
      icon: Wrench,
      titleKey: 'additionalServices.repairs.title',
      descKey: 'additionalServices.repairs.desc',
      imageUrl: 'https://images.unsplash.com/photo-1694533483509-f743b0f18619?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWxsJTIwcmVwYWlyJTIwcGxhc3RlciUyMHBhdGNofGVufDF8fHx8MTc3MDkzNzU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: Snowflake,
      titleKey: 'additionalServices.snow.title',
      descKey: 'additionalServices.snow.desc',
      imageUrl: 'https://images.unsplash.com/photo-1641041038347-d83fba6416f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm93JTIwcmVtb3ZhbCUyMGRyaXZld2F5JTIwc2VydmljZXxlbnwxfHx8fDE3NzA5Mzc1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      color: 'from-cyan-400 to-blue-500'
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <Hammer size={16} />
            {t('additionalServices.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('additionalServices.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('additionalServices.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2"
            >
              {/* Image with Gradient Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={t(service.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-60 group-hover:opacity-50 transition-opacity`}></div>
                
                {/* Icon */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-3 rounded-lg border border-white/30">
                  <service.icon className="text-white" size={28} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {t(service.titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {t(service.descKey)}
                </p>
                
                {/* CTA Button */}
                <button 
                  onClick={scrollToContact}
                  className="flex items-center gap-2 text-primary hover:gap-3 transition-all text-sm font-medium"
                >
                  {t('additionalServices.cta')}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {t('additionalServices.title')}
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {t('additionalServices.subtitle')}
          </p>
          <button
            onClick={scrollToContact}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2 font-medium"
          >
            {t('additionalServices.cta')}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
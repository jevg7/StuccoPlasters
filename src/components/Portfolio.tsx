import { useState } from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Portfolio() {
  const { t } = useLanguage();
  const [showBefore, setShowBefore] = useState(true);

  const projects = [
    {
      id: 1,
      titleKey: 'portfolio.project1.title',
      categoryKey: 'portfolio.project1.category',
      locationKey: 'portfolio.project1.location',
      dateKey: 'portfolio.project1.date',
      descKey: 'portfolio.project1.desc',
      beforeImage: 'https://images.unsplash.com/photo-1757924461488-ef9ad0670978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwbGl2aW5nJTIwcm9vbSUyMGludGVyaW9yJTIwc3R1Y2NvfGVufDF8fHx8MTc3MDQ0MzI2MHww&ixlib=rb-4.1.0&q=80&w=1080',
      afterImage: 'https://images.unsplash.com/photo-1757924461488-ef9ad0670978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwbGl2aW5nJTIwcm9vbSUyMGludGVyaW9yJTIwc3R1Y2NvfGVufDF8fHx8MTc3MDQ0MzI2MHww&ixlib=rb-4.1.0&q=80&w=1080',
      resultKeys: ['portfolio.project1.result1', 'portfolio.project1.result2', 'portfolio.project1.result3']
    },
    {
      id: 2,
      titleKey: 'portfolio.project2.title',
      categoryKey: 'portfolio.project2.category',
      locationKey: 'portfolio.project2.location',
      dateKey: 'portfolio.project2.date',
      descKey: 'portfolio.project2.desc',
      beforeImage: 'https://images.unsplash.com/photo-1672130515395-32583062f72b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwcGxhc3RlciUyMHdhbGxzfGVufDF8fHx8MTc3MDQ0MzI2MHww&ixlib=rb-4.1.0&q=80&w=1080',
      afterImage: 'https://images.unsplash.com/photo-1672130515395-32583062f72b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwcGxhc3RlciUyMHdhbGxzfGVufDF8fHx8MTc3MDQ0MzI2MHww&ixlib=rb-4.1.0&q=80&w=1080',
      resultKeys: ['portfolio.project2.result1', 'portfolio.project2.result2', 'portfolio.project2.result3']
    },
    {
      id: 3,
      titleKey: 'portfolio.project3.title',
      categoryKey: 'portfolio.project3.category',
      locationKey: 'portfolio.project3.location',
      dateKey: 'portfolio.project3.date',
      descKey: 'portfolio.project3.desc',
      beforeImage: 'https://images.unsplash.com/photo-1708517194326-6077b788f04b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjB3YWxsc3xlbnwxfHx8fDE3NzA0NDMyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      afterImage: 'https://images.unsplash.com/photo-1708517194326-6077b788f04b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjB3YWxsc3xlbnwxfHx8fDE3NzA0NDMyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      resultKeys: ['portfolio.project3.result1', 'portfolio.project3.result2', 'portfolio.project3.result3']
    },
    {
      id: 4,
      titleKey: 'portfolio.project4.title',
      categoryKey: 'portfolio.project4.category',
      locationKey: 'portfolio.project4.location',
      dateKey: 'portfolio.project4.date',
      descKey: 'portfolio.project4.desc',
      beforeImage: 'https://images.unsplash.com/photo-1749766878223-6ceae855b28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBiYXRocm9vbSUyMGludGVyaW9yJTIwZGVzaWdufGVufDF8fHx8MTc3MDQ0MzI2MXww&ixlib=rb-4.1.0&q=80&w=1080',
      afterImage: 'https://images.unsplash.com/photo-1749766878223-6ceae855b28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBiYXRocm9vbSUyMGludGVyaW9yJTIwZGVzaWdufGVufDF8fHx8MTc3MDQ0MzI2MXww&ixlib=rb-4.1.0&q=80&w=1080',
      resultKeys: ['portfolio.project4.result1', 'portfolio.project4.result2', 'portfolio.project4.result3']
    }
  ];

  return (
    <section id="proyectos" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <ArrowRight size={16} />
            {t('portfolio.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('portfolio.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Comparison */}
              <div className="relative h-80 overflow-hidden group cursor-pointer">
                <img
                  src={showBefore ? project.beforeImage : project.afterImage}
                  alt={t(project.titleKey)}
                  className="w-full h-full object-cover"
                />
                
                {/* Toggle Button */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => setShowBefore(true)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      showBefore
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white/90 text-foreground hover:bg-white'
                    }`}
                  >
                    {t('portfolio.before')}
                  </button>
                  <button
                    onClick={() => setShowBefore(false)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      !showBefore
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white/90 text-foreground hover:bg-white'
                    }`}
                  >
                    {t('portfolio.after')}
                  </button>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-4 left-4 bg-accent text-accent-foreground px-3 py-1.5 rounded-lg text-sm font-medium">
                  {t(project.categoryKey)}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {t(project.titleKey)}
                </h3>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    {t(project.locationKey)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {t(project.dateKey)}
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">
                  {t(project.descKey)}
                </p>

                {/* Results */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">{t('portfolio.results')}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.resultKeys.map((resultKey, index) => (
                      <span
                        key={index}
                        className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full"
                      >
                        {t(resultKey)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button className="mt-6 w-full border-2 border-primary text-primary py-2.5 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all font-medium">
                  {t('portfolio.button')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="text-center p-6 bg-card rounded-xl">
            <div className="text-4xl font-bold text-primary mb-2">150+</div>
            <div className="text-muted-foreground">{t('portfolio.stat1')}</div>
          </div>
          <div className="text-center p-6 bg-card rounded-xl">
            <div className="text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-muted-foreground">{t('portfolio.stat2')}</div>
          </div>
          <div className="text-center p-6 bg-card rounded-xl">
            <div className="text-4xl font-bold text-primary mb-2">15</div>
            <div className="text-muted-foreground">{t('portfolio.stat3')}</div>
          </div>
          <div className="text-center p-6 bg-card rounded-xl">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">{t('portfolio.stat4')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

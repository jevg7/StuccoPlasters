import { Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function TextureGallery() {
  const { t } = useLanguage();

  const textures = [
    {
      id: 1,
      nameKey: 'textures.venetian.name',
      typeKey: 'textures.venetian.type',
      descKey: 'textures.venetian.desc',
      imageUrl: 'https://images.unsplash.com/photo-1569266113436-651932bb0f27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZW5ldGlhbiUyMHBsYXN0ZXIlMjB3YWxsJTIwdGV4dHVyZXxlbnwxfHx8fDE3NzA0NDMyMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      featKeys: ['textures.venetian.feat1', 'textures.venetian.feat2', 'textures.venetian.feat3']
    },
    {
      id: 2,
      nameKey: 'textures.lime.name',
      typeKey: 'textures.lime.type',
      descKey: 'textures.lime.desc',
      imageUrl: 'https://images.unsplash.com/photo-1519565719-efecb109aab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW1lJTIwc3R1Y2NvJTIwd2FsbCUyMGZpbmlzaHxlbnwxfHx8fDE3NzA0NDMyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      featKeys: ['textures.lime.feat1', 'textures.lime.feat2', 'textures.lime.feat3']
    },
    {
      id: 3,
      nameKey: 'textures.rustic.name',
      typeKey: 'textures.rustic.type',
      descKey: 'textures.rustic.desc',
      imageUrl: 'https://images.unsplash.com/photo-1765980161462-e570da02217f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjB0ZXh0dXJlZCUyMHdhbGwlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzA0NDMyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      featKeys: ['textures.rustic.feat1', 'textures.rustic.feat2', 'textures.rustic.feat3']
    },
    {
      id: 4,
      nameKey: 'textures.smooth.name',
      typeKey: 'textures.smooth.type',
      descKey: 'textures.smooth.desc',
      imageUrl: 'https://images.unsplash.com/photo-1697561608795-8a384d1f4790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGglMjBwb2xpc2hlZCUyMHBsYXN0ZXIlMjB3YWxsfGVufDF8fHx8MTc3MDQ0MzIzMXww&ixlib=rb-4.1.0&q=80&w=1080',
      featKeys: ['textures.smooth.feat1', 'textures.smooth.feat2', 'textures.smooth.feat3']
    }
  ];

  return (
    <section id="texturas" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <Sparkles size={16} />
            {t('textures.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('textures.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('textures.subtitle')}
          </p>
        </div>

        {/* Grid de Texturas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {textures.map((texture) => (
            <div
              key={texture.id}
              className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              {/* Imagen */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={texture.imageUrl}
                  alt={t(texture.nameKey)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Badge de Tipo */}
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {t(texture.typeKey)}
                </div>
              </div>

              {/* Contenido */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(texture.nameKey)}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {t(texture.descKey)}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {texture.featKeys.map((featKey, index) => (
                    <span
                      key={index}
                      className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-md"
                    >
                      {t(featKey)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Overlay CTA */}
              <div className="px-6 pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-4">
                <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm">
                  {t('textures.button.details')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            {t('textures.cta.text')}
          </p>
          <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all">
            {t('textures.cta.button')}
          </button>
        </div>
      </div>
    </section>
  );
}

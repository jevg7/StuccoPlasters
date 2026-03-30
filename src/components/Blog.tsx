import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function Blog() {
  const { t } = useLanguage();

  const blogPosts = [
    {
      id: 1,
      titleKey: 'blog.post1.title',
      excerptKey: 'blog.post1.excerpt',
      categoryKey: 'blog.post1.category',
      readTime: '5 min',
      date: '5 Feb 2026',
      imageUrl: 'https://images.unsplash.com/photo-1769836568602-96cde8735001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMHBhaW50JTIwYnJ1c2glMjB3YWxsfGVufDF8fHx8MTc3MDQ0MzMwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      authorKey: 'blog.post1.author'
    },
    {
      id: 2,
      titleKey: 'blog.post2.title',
      excerptKey: 'blog.post2.excerpt',
      categoryKey: 'blog.post2.category',
      readTime: '7 min',
      date: '1 Feb 2026',
      imageUrl: 'https://images.unsplash.com/photo-1761330439741-3dcf41ee766b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwaG9tZSUyMGRlY29yJTIwdHJlbmRzfGVufDF8fHx8MTc3MDQ0MzMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
      authorKey: 'blog.post2.author'
    },
    {
      id: 3,
      titleKey: 'blog.post3.title',
      excerptKey: 'blog.post3.excerpt',
      categoryKey: 'blog.post3.category',
      readTime: '4 min',
      date: '28 Ene 2026',
      imageUrl: 'https://images.unsplash.com/photo-1767514536575-82aaf8b0afc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWxsJTIwbWFpbnRlbmFuY2UlMjByZW5vdmF0aW9ufGVufDF8fHx8MTc3MDQ0MzMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
      authorKey: 'blog.post3.author'
    }
  ];

  return (
    <section id="blog" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <BookOpen size={16} />
            {t('blog.badge')}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('blog.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={t(post.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {t(post.categoryKey)}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {t(post.titleKey)}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {t(post.excerptKey)}
                </p>

                {/* Author & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-sm text-muted-foreground">{t('blog.by')} {t(post.authorKey)}</span>
                  <button className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1 text-sm font-medium">
                    {t('blog.readmore')}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA to Blog */}
        <div className="text-center mt-12">
          <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all font-medium">
            {t('blog.cta')}
          </button>
        </div>
      </div>
    </section>
  );
}

import { LanguageProvider } from './contexts/LanguageContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { TextureGallery } from './components/TextureGallery';
import { AdditionalServices } from './components/AdditionalServices';
import { Portfolio } from './components/Portfolio';
import { Blog } from './components/Blog';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navigation />
        <main>
          <Hero />
          <Services />
          <TextureGallery />
          <AdditionalServices />
          <Portfolio />
          <Blog />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
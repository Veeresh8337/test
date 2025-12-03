import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { HoroscopeCards } from '@/components/HoroscopeCards';
import { BirthChart } from '@/components/BirthChart';
import { Services } from '@/components/Services';
import { AIAstrologer } from '@/components/AIAstrologer';
import { Testimonials } from '@/components/Testimonials';
import { Footer } from '@/components/Footer';
import { ParticleField } from '@/components/ParticleField';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Floating particles background */}
      <ParticleField />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <Hero />
        <section id="horoscopes">
          <HoroscopeCards />
        </section>
        <section id="birthchart">
          <BirthChart />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="ai">
          <AIAstrologer />
        </section>
        <Testimonials />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;

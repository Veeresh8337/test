import { Sparkles, Heart, Briefcase, Star, Crown } from 'lucide-react';
import { Button } from './ui/button';

const services = [
  {
    icon: Star,
    title: 'Tarot Reading',
    description: 'Unveil hidden truths and gain clarity on life\'s pressing questions through ancient card wisdom.',
    price: 'From $29',
    popular: false,
  },
  {
    icon: Sparkles,
    title: 'Horoscope Analysis',
    description: 'Deep dive into your natal chart for comprehensive insights about your personality and life path.',
    price: 'From $49',
    popular: true,
  },
  {
    icon: Heart,
    title: 'Compatibility Reading',
    description: 'Discover the cosmic chemistry between you and your partner through synastry analysis.',
    price: 'From $59',
    popular: false,
  },
  {
    icon: Briefcase,
    title: 'Career Astrology',
    description: 'Align your professional journey with celestial timing for optimal success and fulfillment.',
    price: 'From $69',
    popular: false,
  },
];

export const Services = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/50 to-background" />
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Premium Services
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
            <span className="text-foreground">Elevate Your </span>
            <span className="text-gradient-gold">Cosmic Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our curated selection of astrological services, each designed to illuminate different aspects of your life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`
                relative h-full p-6 rounded-2xl transition-all duration-500
                glass-card border-border/30
                hover:border-primary/40 hover:scale-[1.02]
                ${service.popular ? 'border-primary/50' : ''}
              `}>
                {/* Popular badge */}
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      <Crown className="w-3 h-3" />
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Icon */}
                <div className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-5
                  bg-primary/10 border border-primary/20
                  group-hover:bg-primary/20 group-hover:border-primary/40
                  transition-all duration-300
                `}>
                  <service.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Price & CTA */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/30">
                  <span className="text-primary font-semibold">{service.price}</span>
                  <Button variant="celestial-ghost" size="sm">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Plan Banner */}
        <div className="relative rounded-3xl overflow-hidden animate-fade-in-up">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-deep via-secondary to-purple-deep" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-glow/20 to-primary/10" />
          
          <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 mb-4">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-primary text-sm font-medium">Premium Membership</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-semibold text-foreground mb-3">
                Unlimited Cosmic Access
              </h3>
              <p className="text-muted-foreground max-w-lg">
                Get unlimited readings, personalized daily insights, and exclusive access to our AI astrologer for just $19.99/month.
              </p>
            </div>
            <Button variant="celestial-glow" size="xl" className="shrink-0">
              Start Free Trial
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

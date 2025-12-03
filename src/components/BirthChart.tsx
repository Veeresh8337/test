import { Sun, Moon, Sunrise } from 'lucide-react';
import { Button } from './ui/button';

const chartElements = [
  {
    icon: Sun,
    title: 'Sun Sign',
    subtitle: 'Your Core Identity',
    description: 'Represents your fundamental essence, ego, and the self you are becoming. It illuminates your life purpose.',
    gradient: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: Moon,
    title: 'Moon Sign',
    subtitle: 'Your Emotional Self',
    description: 'Governs your inner world, emotions, and instinctive reactions. It reveals your deepest needs and desires.',
    gradient: 'from-slate-400/20 to-blue-400/20',
    iconColor: 'text-slate-300',
  },
  {
    icon: Sunrise,
    title: 'Rising Sign',
    subtitle: 'Your Outer Persona',
    description: 'The mask you present to the world, your first impression, and how others perceive you at first glance.',
    gradient: 'from-rose-500/20 to-pink-500/20',
    iconColor: 'text-rose-400',
  },
];

export const BirthChart = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-glow/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Cosmic Anatomy
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
            <span className="text-foreground">Your Birth Chart, </span>
            <span className="text-gradient-gold">Explained</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the three pillars that form your unique celestial blueprint and understand how they shape your destiny.
          </p>
        </div>

        {/* Chart Elements */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {chartElements.map((element, index) => (
            <div
              key={element.title}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`
                relative p-8 rounded-3xl transition-all duration-500
                bg-gradient-to-br ${element.gradient}
                border border-border/50 backdrop-blur-sm
                hover:border-primary/30 hover:scale-[1.02]
                celestial-border
              `}>
                {/* Icon container */}
                <div className="mb-6">
                  <div className={`
                    w-16 h-16 rounded-2xl flex items-center justify-center
                    bg-background/50 border border-border/50
                    group-hover:glow-gold transition-all duration-500
                  `}>
                    <element.icon className={`w-8 h-8 ${element.iconColor}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <span className="text-primary/80 text-xs font-medium tracking-wider uppercase">
                    {element.subtitle}
                  </span>
                  <h3 className="text-2xl font-serif font-semibold text-foreground">
                    {element.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {element.description}
                  </p>
                </div>

                {/* Decorative line */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="celestial" size="lg">
            Calculate Your Birth Chart
          </Button>
        </div>
      </div>
    </section>
  );
};

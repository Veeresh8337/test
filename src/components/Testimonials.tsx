import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Entrepreneur',
    content: 'The birth chart reading was incredibly accurate. It helped me understand why certain patterns kept appearing in my relationships. Truly transformative.',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Creative Director',
    content: 'I was skeptical at first, but the career guidance I received aligned perfectly with opportunities that came my way. The timing insights were spot on.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Life Coach',
    content: 'The AI astrologer is remarkable. Available whenever I need guidance, with surprisingly deep and nuanced responses. A game-changer for daily decisions.',
    rating: 5,
  },
  {
    name: 'Michael Park',
    role: 'Software Engineer',
    content: 'What impressed me most was the scientific approach combined with ancient wisdom. The compatibility reading helped save my relationship.',
    rating: 5,
  },
];

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
  };

  const goNext = () => goTo((activeIndex + 1) % testimonials.length);
  const goPrev = () => goTo((activeIndex - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-deep/10 to-background" />
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
            <span className="text-foreground">Cosmic </span>
            <span className="text-gradient-gold">Transformations</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands who have discovered their celestial path to fulfillment.
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main testimonial card */}
            <div className="glass-card rounded-3xl p-8 md:p-12 border-primary/20 relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-primary/10 to-transparent -translate-y-1/2 translate-x-1/2" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl font-serif text-foreground leading-relaxed mb-8">
                "{testimonials[activeIndex].content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/30 to-purple-glow/30 flex items-center justify-center border border-primary/30">
                  <span className="text-xl font-serif text-primary">
                    {testimonials[activeIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonials[activeIndex].name}</h4>
                  <p className="text-muted-foreground text-sm">{testimonials[activeIndex].role}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button 
                onClick={goPrev}
                className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`
                      w-2 h-2 rounded-full transition-all duration-300
                      ${index === activeIndex 
                        ? 'w-8 bg-primary' 
                        : 'bg-border hover:bg-primary/50'
                      }
                    `}
                  />
                ))}
              </div>
              
              <button 
                onClick={goNext}
                className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

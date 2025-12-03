import { useState } from 'react';

const zodiacSigns = [
  { name: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire' },
  { name: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth' },
  { name: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air' },
  { name: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water' },
  { name: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire' },
  { name: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth' },
  { name: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air' },
  { name: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water' },
  { name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire' },
  { name: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth' },
  { name: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air' },
  { name: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water' },
];

const elementColors = {
  Fire: 'from-orange-500/20 to-red-500/20',
  Earth: 'from-emerald-500/20 to-amber-500/20',
  Air: 'from-sky-500/20 to-violet-500/20',
  Water: 'from-blue-500/20 to-cyan-500/20',
};

export const HoroscopeCards = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Section background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-deep/20 to-transparent" />
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Daily Guidance
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
            <span className="text-foreground">Your Daily </span>
            <span className="text-gradient-gold">Horoscope</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select your zodiac sign to reveal today's cosmic insights and guidance.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {zodiacSigns.map((sign, index) => (
            <div
              key={sign.name}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div 
                className={`
                  relative p-6 rounded-2xl cursor-pointer transition-all duration-500
                  bg-gradient-to-br ${elementColors[sign.element as keyof typeof elementColors]}
                  border border-primary/10 backdrop-blur-sm
                  hover:border-primary/40 hover:scale-105
                  ${hoveredIndex === index ? 'glow-gold' : ''}
                `}
              >
                {/* Glow effect on hover */}
                <div className={`
                  absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500
                  bg-gradient-radial from-primary/20 to-transparent
                  ${hoveredIndex === index ? 'opacity-100' : ''}
                `} />
                
                {/* Symbol */}
                <div className="relative text-center">
                  <span className="text-4xl md:text-5xl text-primary/80 group-hover:text-primary transition-colors duration-300 block mb-3">
                    {sign.symbol}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-foreground mb-1">
                    {sign.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {sign.dates}
                  </p>
                </div>

                {/* Element indicator */}
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

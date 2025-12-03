import { useEffect, useState } from 'react';

const zodiacSymbols = [
  { sign: 'Aries', symbol: '♈' },
  { sign: 'Taurus', symbol: '♉' },
  { sign: 'Gemini', symbol: '♊' },
  { sign: 'Cancer', symbol: '♋' },
  { sign: 'Leo', symbol: '♌' },
  { sign: 'Virgo', symbol: '♍' },
  { sign: 'Libra', symbol: '♎' },
  { sign: 'Scorpio', symbol: '♏' },
  { sign: 'Sagittarius', symbol: '♐' },
  { sign: 'Capricorn', symbol: '♑' },
  { sign: 'Aquarius', symbol: '♒' },
  { sign: 'Pisces', symbol: '♓' },
];

export const ZodiacWheel = () => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 0.1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-primary/20 via-purple-glow/10 to-transparent animate-pulse-glow" />
      
      {/* Main wheel container */}
      <div 
        className="absolute inset-8 rounded-full border border-primary/30"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Inner decorative rings */}
        <div className="absolute inset-4 rounded-full border border-primary/20" />
        <div className="absolute inset-8 rounded-full border border-purple-glow/20" />
        <div className="absolute inset-12 rounded-full border border-primary/10" />
        
        {/* Zodiac symbols */}
        {zodiacSymbols.map((zodiac, index) => {
          const angle = (index * 30 - 90) * (Math.PI / 180);
          const radius = 42; // percentage from center
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);
          
          return (
            <div
              key={zodiac.sign}
              className="absolute text-primary/80 text-2xl md:text-3xl font-light transition-all duration-300 hover:text-primary hover:scale-125"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
              }}
              title={zodiac.sign}
            >
              {zodiac.symbol}
            </div>
          );
        })}
      </div>

      {/* Center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-radial from-primary/40 via-primary/20 to-transparent animate-pulse" />
        <div className="absolute w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/60 blur-sm" />
        <div className="absolute w-4 h-4 md:w-6 md:h-6 rounded-full bg-primary" />
      </div>

      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ transform: `rotate(${rotation}deg)` }}>
        {[0, 60, 120].map((angle) => (
          <line
            key={angle}
            x1="50%"
            y1="15%"
            x2="50%"
            y2="85%"
            stroke="hsl(42 83% 77% / 0.1)"
            strokeWidth="1"
            transform={`rotate(${angle} 50% 50%)`}
          />
        ))}
      </svg>
    </div>
  );
};

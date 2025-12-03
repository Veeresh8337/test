import { useState } from 'react';
import { Button } from './ui/button';
import { Sparkles, Instagram, Twitter, Youtube, Send } from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Daily Horoscope', href: '#' },
    { name: 'Birth Chart', href: '#' },
    { name: 'Compatibility', href: '#' },
    { name: 'Tarot Reading', href: '#' },
  ],
  company: [
    { name: 'About Us', href: '#' },
    { name: 'Our Astrologers', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Contact', href: '#' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
};

const zodiacSymbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

export const Footer = () => {
  const [email, setEmail] = useState('');

  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-midnight to-background" />
      
      {/* Zodiac symbols decoration */}
      <div className="absolute top-0 left-0 right-0 flex justify-center gap-8 py-4 border-t border-border/20">
        {zodiacSymbols.map((symbol, index) => (
          <span 
            key={index} 
            className="text-primary/20 text-lg hover:text-primary/60 transition-colors cursor-default"
          >
            {symbol}
          </span>
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-4 pt-12">
        {/* Newsletter Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Join Our Cosmic Community</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Receive Daily Celestial Insights
          </h3>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Subscribe to our newsletter for personalized horoscopes and exclusive cosmic guidance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl bg-muted/30 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
            <Button variant="celestial" size="lg" className="shrink-0">
              <Send className="w-4 h-4" />
              Subscribe
            </Button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-glow flex items-center justify-center">
                <span className="text-xl">✧</span>
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">Celestia</span>
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              Illuminating your path with ancient wisdom and modern technology.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2024 Celestia. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-primary">✧</span> under the stars
          </p>
        </div>
      </div>
    </footer>
  );
};

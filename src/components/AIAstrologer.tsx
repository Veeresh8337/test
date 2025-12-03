import { Bot, MessageCircle, Zap, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';

const chatMessages = [
  { type: 'user', message: 'What does my Venus in Scorpio mean for relationships?' },
  { type: 'ai', message: 'Venus in Scorpio gives you an intensely passionate approach to love. You crave deep, transformative connections and are drawn to mystery in partners...' },
  { type: 'user', message: 'How will this week\'s Mercury transit affect me?' },
  { type: 'ai', message: 'With Mercury entering your 10th house, expect increased communication in career matters. This is an excellent time for important conversations with supervisors...' },
];

export const AIAstrologer = () => {
  const [visibleMessages, setVisibleMessages] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleMessages(prev => (prev < chatMessages.length ? prev + 1 : 0));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-cosmic" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-purple-glow/15 via-transparent to-transparent" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in-up">
            <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
              AI-Powered Guidance
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">
              <span className="text-foreground">Your Personal </span>
              <span className="text-gradient-gold">AI Astrologer</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Experience the future of astrology with our advanced AI assistant. Available 24/7 to answer your cosmic questions with deep astrological knowledge and personalized insights.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Zap, text: 'Instant Responses' },
                { icon: Clock, text: 'Available 24/7' },
                { icon: MessageCircle, text: 'Natural Conversation' },
                { icon: Bot, text: 'Deep Knowledge' },
              ].map((feature, index) => (
                <div key={feature.text} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/30">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <Button variant="celestial-glow" size="lg">
              <MessageCircle className="w-5 h-5" />
              Start Chatting Now
            </Button>
          </div>

          {/* Chat Interface Preview */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-3xl overflow-hidden glass-card border-primary/20 p-6">
              {/* Chat Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-border/30 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-glow flex items-center justify-center glow-gold">
                  <Bot className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Celestia AI</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Online</span>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="space-y-4 min-h-[300px]">
                {chatMessages.slice(0, visibleMessages).map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                  >
                    <div className={`
                      max-w-[80%] p-4 rounded-2xl text-sm
                      ${msg.type === 'user' 
                        ? 'bg-primary text-primary-foreground rounded-br-md' 
                        : 'bg-muted/50 text-foreground rounded-bl-md border border-border/30'
                      }
                    `}>
                      {msg.message}
                    </div>
                  </div>
                ))}
                
                {/* Typing indicator */}
                {visibleMessages < chatMessages.length && visibleMessages > 0 && chatMessages[visibleMessages]?.type === 'ai' && (
                  <div className="flex justify-start">
                    <div className="bg-muted/50 px-4 py-3 rounded-2xl rounded-bl-md border border-border/30">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input placeholder */}
              <div className="mt-4 pt-4 border-t border-border/30">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/30">
                  <span className="text-muted-foreground text-sm">Ask about your cosmic destiny...</span>
                </div>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-radial from-primary/10 via-transparent to-transparent -z-10 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

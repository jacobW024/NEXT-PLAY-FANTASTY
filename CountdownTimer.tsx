import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Trophy, Zap } from 'lucide-react';

export function CountdownTimer() {
  // Week 1 Thursday Night Football - September 5, 2024 at 8:20 PM ET
  const targetDate = new Date('2024-09-05T20:20:00-04:00');
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  const [isGameTime, setIsGameTime] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setIsGameTime(true);
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (isGameTime) {
    return null; // Hide countdown when game starts
  }

  return (
    <Card className="glass-premium border-oracle-primary/30 mb-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10"></div>
      <CardContent className="p-6 relative z-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Trophy className="h-6 w-6 text-oracle-accent animate-pulse" />
            <h2 className="font-bold font-bold text-2xl text-oracle-primary">
              SEASON KICKOFF
            </h2>
            <Zap className="h-6 w-6 text-oracle-accent animate-pulse" />
          </div>
          
          <p className="text-yellow-400 mb-4 text-lg">
            Week 1 Thursday Night Football starts in:
          </p>
          
          <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
            <div className="text-center">
              <div className="bg-oracle-dark/70 rounded-lg p-3 border border-oracle-primary/30">
                <div className="text-3xl font-bold text-oracle-primary font-bold">
                  {timeLeft.days.toString().padStart(2, '0')}
                </div>
                <div className="text-xs text-yellow-400 uppercase tracking-wide">Days</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-oracle-dark/70 rounded-lg p-3 border border-oracle-primary/30">
                <div className="text-3xl font-bold text-oracle-primary font-bold">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </div>
                <div className="text-xs text-yellow-400 uppercase tracking-wide">Hours</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-oracle-dark/70 rounded-lg p-3 border border-oracle-primary/30">
                <div className="text-3xl font-bold text-oracle-primary font-bold">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </div>
                <div className="text-xs text-yellow-400 uppercase tracking-wide">Min</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-oracle-dark/70 rounded-lg p-3 border border-oracle-primary/30">
                <div className="text-3xl font-bold text-oracle-primary font-bold animate-pulse">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                <div className="text-xs text-yellow-400 uppercase tracking-wide">Sec</div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-center gap-2">
            <Clock className="h-4 w-4 text-oracle-accent" />
            <p className="text-sm text-yellow-400">
              Get your championship team ready!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
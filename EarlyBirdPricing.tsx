import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Timer, TrendingUp, Users } from "lucide-react";
import { useState, useEffect } from "react";

export function EarlyBirdPricing() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  const [spotsLeft] = useState(27);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        else if (days > 0) { days--; hours = 23; minutes = 59; seconds = 59; }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="glass-premium border-yellow-400/50 bg-gradient-to-br from-yellow-900/20 to-orange-900/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold text-yellow-400">
            🔥 Early Bird Special
          </CardTitle>
          <Badge className="bg-red-600 text-white animate-pulse">
            LIMITED TIME
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-2">
            <span className="line-through text-gray-500 text-xl mr-2">$20</span>
            <span className="text-yellow-400">$12</span>
            <span className="text-lg text-gray-300">/month</span>
          </div>
          <p className="text-oracle-primary font-bold">Save 40% - First 100 Users Only!</p>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="bg-oracle-dark/50 rounded p-2">
            <div className="text-2xl font-bold text-white">{timeLeft.days}</div>
            <div className="text-xs text-gray-400">Days</div>
          </div>
          <div className="bg-oracle-dark/50 rounded p-2">
            <div className="text-2xl font-bold text-white">{timeLeft.hours}</div>
            <div className="text-xs text-gray-400">Hours</div>
          </div>
          <div className="bg-oracle-dark/50 rounded p-2">
            <div className="text-2xl font-bold text-white">{timeLeft.minutes}</div>
            <div className="text-xs text-gray-400">Min</div>
          </div>
          <div className="bg-oracle-dark/50 rounded p-2">
            <div className="text-2xl font-bold text-white">{timeLeft.seconds}</div>
            <div className="text-xs text-gray-400">Sec</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-300">
            <Users className="h-4 w-4" />
            <span>{spotsLeft} spots remaining</span>
          </div>
          <div className="flex items-center gap-2 text-yellow-400">
            <TrendingUp className="h-4 w-4" />
            <span>73 claimed</span>
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
          <Timer className="h-4 w-4 mr-2" />
          Claim Early Bird Pricing
        </Button>

        <p className="text-xs text-center text-gray-400">
          Lock in this rate forever - price never increases for early birds!
        </p>
      </CardContent>
    </Card>
  );
}
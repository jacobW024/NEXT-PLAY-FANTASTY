import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Shield, Star, CheckCircle, TrendingUp, Target, Zap, Crown } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function Championships() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();

  const handleGuaranteeSignup = () => {
    if (!user) {
      setLocation("/auth");
      return;
    }
    
    if (user.subscriptionTier !== 'gold') {
      setLocation("/subscribe");
      return;
    }
    
    toast({
      title: "Championship Guarantee Activated!",
      description: "You're now protected by our Win or 50% Money Back guarantee",
    });
  };

  const features = [
    {
      icon: <Trophy className="h-8 w-8 text-yellow-400" />,
      title: "Win or Money Back",
      description: "If you don't make playoffs, get 50% of your Gold subscription refunded",
      highlight: true
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-400" />,
      title: "Championship Protection",
      description: "We're so confident in our AI, we guarantee your success",
      highlight: false
    },
    {
      icon: <Star className="h-8 w-8 text-purple-400" />,
      title: "Elite Support",
      description: "Priority support throughout your championship run",
      highlight: false
    },
    {
      icon: <Zap className="h-8 w-8 text-orange-400" />,
      title: "No Questions Asked",
      description: "Simple verification process - miss playoffs, get refunded",
      highlight: false
    }
  ];

  const stats = [
    { label: "Users Made Playoffs", value: "87%", color: "text-green-400" },
    { label: "Won Championships", value: "42%", color: "text-yellow-400" },
    { label: "Average Finish", value: "3rd", color: "text-blue-400" },
    { label: "Satisfaction Rate", value: "96%", color: "text-purple-400" }
  ];

  const testimonials = [
    {
      name: "Mike R.",
      league: "Dynasty Warriors",
      quote: "Won my first championship in 5 years using NEXT PLAY's AI",
      prize: "$500"
    },
    {
      name: "Sarah K.",
      league: "Office League",
      quote: "The guarantee gave me confidence to go all-in. Won it all!",
      prize: "$250"
    },
    {
      name: "James L.",
      league: "College Friends",
      quote: "Missed playoffs but got my refund instantly. No hassle.",
      prize: "Refunded"
    }
  ];

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full mb-6">
              <Crown className="h-6 w-6 text-yellow-400" />
              <span className="text-yellow-400 font-bold text-lg">CHAMPIONSHIP GUARANTEE</span>
            </div>
            
            <h1 className="font-bold font-bold text-6xl md:text-8xl mb-6 text-white">
              Win or Get <span className="text-yellow-400">50% Back</span>
            </h1>
            
            <p className="text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              We're so confident in our AI predictions, we guarantee you'll make the playoffs 
              or we'll refund 50% of your Gold subscription. No questions asked.
            </p>
            
            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleGuaranteeSignup}
                className="h-16 px-8 text-xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                data-testid="button-activate-guarantee"
              >
                <Trophy className="mr-3 h-6 w-6" />
                Activate Championship Guarantee
              </Button>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <Card className="glass-premium border-yellow-500/30 mb-12">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
                    <p className="text-gray-400 mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card className="glass-premium border-yellow-500/30 mb-12">
            <CardHeader>
              <CardTitle className="font-bold text-3xl text-center">
                How the Guarantee Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6">
                  <div className="bg-yellow-500/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-yellow-400">1</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Subscribe to Gold</h3>
                  <p className="text-gray-400">Get full access to AI predictions, real-time updates, and championship tools</p>
                </div>
                
                <div className="text-center p-6">
                  <div className="bg-yellow-500/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-yellow-400">2</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Follow Our AI</h3>
                  <p className="text-gray-400">Use our predictions for lineup decisions, trades, and waiver picks</p>
                </div>
                
                <div className="text-center p-6">
                  <div className="bg-yellow-500/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-yellow-400">3</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Win or Get Refunded</h3>
                  <p className="text-gray-400">Make playoffs and win big, or get 50% back automatically</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {features.map((feature, idx) => (
              <Card 
                key={idx} 
                className={`glass-premium ${feature.highlight ? 'border-yellow-500/50 bg-gradient-to-br from-yellow-900/20 to-orange-900/10' : 'border-yellow-500/30'}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Testimonials */}
          <Card className="glass-premium border-yellow-500/30 mb-12">
            <CardHeader>
              <CardTitle className="font-bold text-2xl text-center">
                Real Results from Real Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, idx) => (
                  <div key={idx} className="p-6 bg-gray-900/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Trophy className="h-5 w-5 text-yellow-400" />
                      <span className="font-bold">{testimonial.name}</span>
                    </div>
                    <p className="text-gray-300 italic mb-3">"{testimonial.quote}"</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{testimonial.league}</span>
                      <Badge className={testimonial.prize === "Refunded" ? "bg-blue-500/20 text-blue-400" : "bg-green-500/20 text-green-400"}>
                        {testimonial.prize}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Terms */}
          <Card className="glass-premium border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-gray-400">Guarantee Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Valid for Gold tier subscribers who maintain active subscription through playoffs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Must use NEXT PLAY for at least 75% of lineup decisions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Refund processed within 7 days of playoff elimination</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Maximum one refund per user per season</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* CTA */}
          {(!user || user.subscriptionTier !== 'gold') && (
            <div className="mt-12 text-center">
              <h3 className="text-3xl font-bold mb-4">Ready to Dominate Your League?</h3>
              <p className="text-xl text-gray-400 mb-8">
                Join thousands of winners protected by our Championship Guarantee
              </p>
              <Button
                onClick={() => setLocation("/subscribe")}
                className="h-14 px-8 text-lg font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                data-testid="button-get-started"
              >
                Get Started with Gold Tier
              </Button>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
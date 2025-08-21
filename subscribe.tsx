import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { EarlyBirdPricing } from "@/components/EarlyBirdPricing";
// import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { 
  Crown, 
  Zap, 
  Trophy, 
  Star, 
  Clock, 
  MessageSquare, 
  TrendingUp,
  Shield,
  CheckCircle
} from "lucide-react";

// Stripe will be initialized later to avoid loading errors in development
const stripePromise = Promise.resolve(null);

export default function Subscribe() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<'silver' | 'gold'>('silver');
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = {
    silver: {
      name: 'Silver Oracle',
      price: '15.00',
      monthly: '$15/month',
      features: [
        'AI-Powered Predictions Every 5 Minutes',
        'Advanced Player Analytics',
        'Breaking News with Fantasy Impact',
        'Premium Chat Assistant',
        'Draft Assistant Tool',
        'Live Game Updates',
        'Email Support'
      ],
      icon: <Star className="h-6 w-6" />,
      color: 'from-gray-400 to-gray-600',
      borderColor: 'border-gray-400/30'
    },
    gold: {
      name: 'Gold Champion',
      price: '20.00',
      monthly: '$20/month',
      features: [
        'Real-Time AI Predictions (30 Second Updates)',
        'Elite Player Analytics & Projections',
        'Instant Breaking News Alerts',
        'Unlimited AI Chat Assistant',
        'Advanced Draft Board',
        'Live Play-by-Play Analysis',
        'Priority Support',
        'Exclusive Championship Insights'
      ],
      icon: <Crown className="h-6 w-6" />,
      color: 'from-yellow-400 to-yellow-600',
      borderColor: 'border-yellow-400/30'
    }
  };

  const currentPlan = plans[selectedPlan];

  const handleSubscribe = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to subscribe to a plan.",
        variant: "destructive",
      });
      // Redirect to auth page after showing toast
      setTimeout(() => {
        setLocation("/auth");
      }, 1000);
      return;
    }

    setIsProcessing(true);
    
    try {
      // Create Stripe checkout session
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: selectedPlan === 'silver' ? 'price_silver' : 'price_gold',
          planType: selectedPlan,
        }),
      });

      const { sessionId } = await response.json();
      
      if (sessionId) {
        // In production, Stripe will redirect automatically
        // For development, we'll show success message
        toast({
          title: "Payment Initiated",
          description: "Redirecting to payment checkout...",
        });
        
        // In production, this would redirect to Stripe Checkout
        // window.location.href = `https://checkout.stripe.com/pay/${sessionId}`;
        console.log('Stripe checkout session created:', sessionId);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to initiate payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Early Bird Special */}
          <div className="max-w-lg mx-auto mb-8">
            <EarlyBirdPricing />
          </div>
          
          <div className="text-center mb-12">
            <h1 className="font-bold font-bold text-4xl md:text-6xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Upgrade to Championship Tier
            </h1>
            <p className="text-xl text-yellow-400">
              Unlock premium features and dominate your fantasy league
            </p>
          </div>

          {/* Plan Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card 
              className={`cursor-pointer transition-all ${selectedPlan === 'silver' ? 'ring-2 ring-gray-400 bg-gray-400/10' : 'hover:bg-gray-900/50'} glass-premium ${plans.silver.borderColor}`}
              onClick={() => setSelectedPlan('silver')}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {plans.silver.icon}
                    <span className="font-bold text-gray-400">Silver Oracle</span>
                  </div>
                  <Badge className="bg-gray-400/20 text-gray-400 border-gray-400/30">
                    Popular
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-4 text-gray-400">$15<span className="text-lg text-gray-400">/month</span></div>
                <ul className="space-y-2">
                  {plans.silver.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-gray-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card 
              className={`cursor-pointer transition-all ${selectedPlan === 'gold' ? 'ring-2 ring-yellow-400 bg-yellow-400/10' : 'hover:bg-gray-900/50'} glass-premium ${plans.gold.borderColor}`}
              onClick={() => setSelectedPlan('gold')}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {plans.gold.icon}
                    <span className="font-bold text-yellow-400">Gold Champion</span>
                  </div>
                  <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                    Best Value
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-4 text-yellow-400">$20<span className="text-lg text-yellow-400">/month</span></div>
                <ul className="space-y-2">
                  {plans.gold.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Payment Section */}
          <Card className="glass-premium border-oracle-primary/30 max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  {currentPlan.icon}
                  <span className="font-bold text-oracle-primary">
                    Subscribe to {currentPlan.name}
                  </span>
                </div>
                <div className="text-2xl font-bold text-oracle-accent">
                  {currentPlan.monthly}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-yellow-400 mb-4">
                  Secure payment processed by Stripe
                </p>
                
                {/* Stripe Checkout Button */}
                <Button
                  onClick={handleSubscribe}
                  disabled={isProcessing || !user}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-bold h-12 text-lg border-2 border-blue-400 hover:border-blue-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                  data-testid="button-subscribe"
                >
                  {isProcessing ? "Processing..." : `Subscribe to ${currentPlan.name}`}
                </Button>
              </div>

              <div className="text-xs text-yellow-400 text-center mt-4">
                <p>• Cancel anytime</p>
                <p>• Secure Stripe payments</p>
                <p>• Instant access after payment</p>
              </div>
            </CardContent>
          </Card>

          {/* Current Subscription Status */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
            <Card className="glass-premium border-oracle-primary/30 mt-8">
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 mx-auto mb-4 text-oracle-accent" />
                <h3 className="text-xl font-semibold mb-2">Current Subscription</h3>
                <Badge className="text-lg px-4 py-2">
                  {user.subscriptionTier.toUpperCase()}
                </Badge>
                <p className="text-yellow-400 mt-2">
                  You can upgrade or manage your subscription at any time
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
import { Button } from "@/components/ui/button";
import { Rocket, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

export function CallToActionSection() {
  const [, setLocation] = useLocation();
  return (
    <section className="py-20 px-6 relative">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-800/80 to-slate-900" data-testid="cta-background" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-bold font-black text-4xl md:text-6xl mb-6 text-yellow-400 drop-shadow-lg" data-testid="cta-title">
          YOUR CHAMPIONSHIP
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500">
            {" "}AWAITS
          </span>
        </h2>
        
        <p className="text-xl md:text-2xl text-yellow-400 mb-8 leading-relaxed" data-testid="cta-description">
          Join the revolution in fantasy football with cutting-edge AI technology and professional analytics.
        </p>
        
        <div className="mb-12 text-center">
          <p className="text-lg text-gray-400 italic">
            Ready to win? Scroll up to get started.
          </p>
        </div>
        
        <div className="flex items-center justify-center space-x-8 text-sm text-yellow-400">
          <span className="flex items-center" data-testid="benefit-accuracy">
            <CheckCircle className="text-yellow-400 mr-2 h-4 w-4" />
            AI-Powered Predictions
          </span>
          <span className="flex items-center" data-testid="benefit-winnings">
            <CheckCircle className="text-yellow-400 mr-2 h-4 w-4" />
            Professional Analytics
          </span>
          <span className="flex items-center" data-testid="benefit-guarantee">
            <CheckCircle className="text-yellow-400 mr-2 h-4 w-4" />
            7-Day Free Trial
          </span>
        </div>
      </div>
    </section>
  );
}

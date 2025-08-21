import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Crown,
  Trophy 
} from "lucide-react";

export function DashboardPreview() {
  return (
    <section className="py-20 px-6" id="predictions">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-bold font-bold text-4xl md:text-5xl mb-6 text-yellow-400 drop-shadow-lg" data-testid="dashboard-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500">
              NEXT PLAY DASHBOARD
            </span>
          </h2>
          <p className="text-2xl font-black max-w-3xl mx-auto" 
             style={{ 
               color: '#FFD700',
               WebkitTextStroke: '1px black',
               textShadow: '4px 4px 8px rgba(0, 0, 0, 1), -1px -1px 0 black, 1px -1px 0 black, -1px 1px 0 black, 1px 1px 0 black', 
               backgroundColor: 'rgba(0, 0, 0, 0.95)', 
               padding: '1.5rem', 
               borderRadius: '0.75rem',
               border: '3px solid #FFD700'
             }}
             data-testid="dashboard-description">
            Real-time AI predictions, advanced analytics, and championship-winning insights all in one premium dashboard.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Live Predictions Card */}
          <Card className="glass-morphism hover-tilt prediction-card border-oracle-emerald/20" data-testid="card-predictions">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="font-bold font-bold text-xl">Live Predictions</span>
                <Badge variant="destructive" className="text-xs live-indicator">LIVE</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Josh Allen", position: "QB - BUF", points: "32.8 pts", confidence: "98%" },
                  { name: "Saquon Barkley", position: "RB - PHI", points: "28.6 pts", confidence: "95%" },
                  { name: "Ja'Marr Chase", position: "WR - CIN", points: "24.2 pts", confidence: "93%" }
                ].map((prediction, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-3 bg-oracle-dark/30 rounded-lg"
                    data-testid={`prediction-${index}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-oracle-emerald to-oracle-gold rounded-full flex items-center justify-center">
                        <Activity className="h-4 w-4 text-oracle-dark" />
                      </div>
                      <div>
                        <div className="font-semibold" data-testid={`player-name-${index}`}>
                          {prediction.name}
                        </div>
                        <div className="text-sm text-yellow-400" data-testid={`player-position-${index}`}>
                          {prediction.position}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-oracle-emerald font-bold" data-testid={`player-points-${index}`}>
                        {prediction.points}
                      </div>
                      <div className="text-xs text-oracle-emerald" data-testid={`player-confidence-${index}`}>
                        {prediction.confidence} confidence
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="outline"
                className="w-full mt-4 bg-oracle-emerald/20 hover:bg-oracle-emerald/30 border-oracle-emerald/30 text-oracle-emerald"
                data-testid="button-view-predictions"
              >
                View All Predictions
              </Button>
            </CardContent>
          </Card>
          
          {/* Trade Analyzer Card */}
          <Card className="glass-morphism hover-tilt prediction-card border-oracle-gold/20" data-testid="card-trade-analyzer">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="font-bold font-bold text-xl">Trade Analyzer</span>
                <ArrowRight className="h-5 w-5 text-oracle-gold" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-oracle-dark/30 rounded-lg">
                  <div className="text-sm text-yellow-400 mb-2">Trade Impact Score</div>
                  <div className="text-3xl font-bold font-bold text-oracle-emerald" data-testid="trade-impact-score">+8.4</div>
                  <div className="text-xs text-oracle-emerald">Excellent Trade</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-center flex-1">
                    <div className="text-sm text-yellow-400">You Give</div>
                    <div className="font-semibold" data-testid="trade-give">CMC + Kelce</div>
                  </div>
                  <ArrowRight className="text-oracle-gold mx-4" />
                  <div className="text-center flex-1">
                    <div className="text-sm text-yellow-400">You Get</div>
                    <div className="font-semibold" data-testid="trade-get">Jefferson + Kittle</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-yellow-400">Weekly Boost</div>
                    <div className="text-oracle-emerald" data-testid="weekly-boost">+3.2 pts</div>
                  </div>
                  <div>
                    <div className="text-yellow-400">ROS Value</div>
                    <div className="text-oracle-emerald" data-testid="ros-value">+12%</div>
                  </div>
                </div>
              </div>
              
              <Button 
                variant="outline"
                className="w-full mt-4 bg-oracle-gold/20 hover:bg-oracle-gold/30 border-oracle-gold/30 text-oracle-gold"
                data-testid="button-analyze-trade"
              >
                Analyze Trade
              </Button>
            </CardContent>
          </Card>
          
          {/* Performance Analytics Card */}
          <Card className="glass-morphism hover-tilt prediction-card border-oracle-emerald/20" data-testid="card-performance">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="font-bold font-bold text-xl">Your Performance</span>
                <TrendingUp className="h-5 w-5 text-oracle-emerald" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-oracle-dark/30 rounded-lg">
                  <div className="text-sm text-yellow-400 mb-2">Current Rank</div>
                  <div className="text-3xl font-bold font-bold text-oracle-gold" data-testid="current-rank">#2</div>
                  <div className="text-xs text-oracle-emerald">of 12 teams</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-3 bg-oracle-emerald/10 rounded-lg">
                    <div className="text-oracle-emerald font-bold text-xl" data-testid="team-record">8-2</div>
                    <div className="text-yellow-400">Record</div>
                  </div>
                  <div className="text-center p-3 bg-oracle-gold/10 rounded-lg">
                    <div className="text-oracle-gold font-bold text-xl" data-testid="points-for">1,247</div>
                    <div className="text-yellow-400">Points For</div>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm text-yellow-400">Playoff Odds</div>
                  <div className="text-2xl font-bold font-bold text-oracle-emerald" data-testid="playoff-odds">97.8%</div>
                </div>
              </div>
              
              <Button 
                variant="outline"
                className="w-full mt-4 bg-oracle-emerald/20 hover:bg-oracle-emerald/30 border-oracle-emerald/30 text-oracle-emerald"
                data-testid="button-view-analytics"
              >
                View Full Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
        
        {/* Championship section with gradient background */}
        <div 
          className="glass-dark rounded-3xl p-8 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
          data-testid="championship-cta"
        >
          <div className="relative z-10 text-center">
            <h3 className="font-bold font-bold text-2xl md:text-3xl mb-4">
              Ready to Experience Championship-Level Intelligence?
            </h3>
            <p className="text-lg text-yellow-400 mb-6">
              Join the platform that's helping fantasy players win $50,000+ per season
            </p>
            <Button 
              className="px-8 py-4 bg-oracle-gold text-oracle-dark hover:bg-oracle-gold/90 rounded-xl text-lg font-bold transition-all transform hover:scale-105"
              data-testid="button-upgrade-premium"
            >
              <Crown className="mr-2 h-5 w-5" />
              Upgrade to Premium
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

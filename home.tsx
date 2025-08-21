import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { NavigationBar } from "@/components/NavigationBar";
import { AIAssistant } from "@/components/AIAssistant";
import { AIChat } from "@/components/AIChat";
import { TradeCalculator } from "@/components/TradeCalculator";
import { BreakingNews } from "@/components/BreakingNews";
import { PlayersToWatch } from "@/components/PlayersToWatch";
import { CountdownTimer } from "@/components/CountdownTimer";
import { AIChatSidebar } from "@/components/AIChatSidebar";
import { InstantValueCard } from "@/components/InstantValueCard";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

import { useLocation } from "wouter";
import type { User, Prediction, Watchlist } from "@shared/schema";
import { 
  Activity, 
  TrendingUp, 
  Users, 
  Crown,
  Star,
  AlertCircle,
  Brain,
  Target,
  Trophy,
  Shield,
  Sparkles,
  Clock,
  ChartBar,
  ArrowUp,
  ArrowDown,
  MessageSquare,
  Zap,
  ChartLine,
  TrendingDown
} from "lucide-react";

export default function Home() {
  const { user, isLoading: userLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Show loading state while checking authentication
  if (userLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // Redirect to login if not authenticated (after loading is complete)
  if (!isAuthenticated && !userLoading) {
    setLocation("/auth");
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  const { data: predictions, isLoading: predictionsLoading, error: predictionsError } = useQuery<Prediction[]>({
    queryKey: ["/api/predictions"],
    enabled: isAuthenticated,
  });

  const { data: watchlist, isLoading: watchlistLoading } = useQuery<Watchlist[]>({
    queryKey: ["/api/watchlist"],
    enabled: isAuthenticated,
  });

  // Handle unauthorized errors
  useEffect(() => {
    if (predictionsError && (predictionsError.message.includes('Unauthorized') || predictionsError.message.includes('401'))) {
      toast({
        title: "Session Expired",
        description: "Please login again",
        variant: "destructive",
      });
      setTimeout(() => {
        setLocation("/auth");
      }, 500);
    }
  }, [predictionsError, toast, setLocation]);

  if (userLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <LoadingSpinner size="lg" className="text-yellow-400" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      
      <div className="pt-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Instant Value Card for New Users */}
          <InstantValueCard />
          
          {/* Countdown Timer */}
          <CountdownTimer />

          {/* Welcome Header */}
          <div className="mb-12 text-center animate-scale-in">
            <h1 className="font-bold font-bold text-5xl md:text-7xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]" data-testid="welcome-title">
              Welcome Back,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-[length:200%_auto] animate-gradient-shift">
                {user?.firstName || 'Champion'}
              </span>
            </h1>
            <p className="text-xl text-yellow-400 font-bold" data-testid="welcome-subtitle">
              Your Championship Command Center • Live Week 18 Predictions
            </p>
          </div>

          {/* User Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="bg-gray-900 border-yellow-400/30 hover:border-yellow-400 transition-all" data-testid="stat-subscription">
              <CardContent className="p-6 text-center">
                <Crown className={`h-10 w-10 mx-auto mb-3 ${
                  user?.subscriptionTier === 'gold' ? 'text-yellow-400 drop-shadow-[0_0_20px_rgba(255,214,10,0.8)]' : 
                  user?.subscriptionTier === 'silver' ? 'text-blue-400 drop-shadow-[0_0_20px_rgba(91,134,174,0.8)]' : 'text-yellow-400'
                }`} />
                <div className="text-3xl font-bold font-bold text-yellow-400">
                  {user?.subscriptionTier?.toUpperCase() || 'BRONZE'}
                </div>
                <div className="text-sm text-yellow-400 font-medium">Current Tier</div>
              </CardContent>
            </Card>

            <Card className="glass-premium border-oracle-primary/30 hover-tilt prediction-card" data-testid="stat-accuracy">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-10 w-10 mx-auto mb-3 text-oracle-primary drop-shadow-[0_0_20px_rgba(91,134,174,0.8)]" />
                <div className="text-3xl font-bold font-bold text-oracle-primary neon-glow">94.7%</div>
                <div className="text-sm text-yellow-400 font-medium">Your Accuracy</div>
              </CardContent>
            </Card>

            <Card className="glass-premium border-oracle-gold/30 hover-tilt prediction-card" data-testid="stat-watchlist">
              <CardContent className="p-6 text-center">
                <Star className="h-10 w-10 mx-auto mb-3 text-oracle-gold drop-shadow-[0_0_20px_rgba(255,214,10,0.8)]" />
                <div className="text-3xl font-bold font-bold text-oracle-gold neon-glow">
                  {watchlist?.length || 0}
                </div>
                <div className="text-sm text-yellow-400 font-medium">Players Watched</div>
              </CardContent>
            </Card>

            <Card className="glass-premium border-oracle-red/30 hover-tilt prediction-card holographic" data-testid="stat-active">
              <CardContent className="p-6 text-center">
                <Activity className="h-10 w-10 mx-auto mb-3 text-oracle-red drop-shadow-[0_0_20px_rgba(255,0,0,0.8)]" />
                <Badge variant="destructive" className="live-indicator text-lg font-bold">LIVE</Badge>
                <div className="text-sm text-yellow-400 font-medium mt-2">Status</div>
              </CardContent>
            </Card>
          </div>

          {/* AI Assistant Section */}
          <div className="mb-12">
            <AIAssistant />
          </div>

          {/* Breaking News Section */}
          <div className="mb-12">
            <BreakingNews />
          </div>

          {/* Players to Watch Section */}
          <div className="mb-12">
            <PlayersToWatch />
          </div>

          {/* Trade Calculator Section (Elite Only) */}
          <div className="mb-12">
            <TradeCalculator />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Live Predictions */}
            <Card className="glass-premium border-oracle-primary/30 hover-tilt" data-testid="card-live-predictions">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="font-bold font-bold text-2xl text-oracle-primary neon-glow">Your Live Predictions</span>
                  <Badge variant="destructive" className="live-indicator text-sm font-bold px-4 py-2">LIVE</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {predictionsLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : predictionsError ? (
                  <div className="flex items-center justify-center py-8 text-oracle-red">
                    <AlertCircle className="h-5 w-5 mr-2" />
                    Failed to load predictions
                  </div>
                ) : predictions && predictions.length > 0 ? (
                  <div className="space-y-4">
                    {predictions.slice(0, 5).map((prediction: any, index: number) => (
                      <div 
                        key={prediction.id}
                        className="flex items-center justify-between p-3 bg-oracle-dark/30 rounded-lg"
                        data-testid={`prediction-${index}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-oracle-primary to-oracle-accent rounded-full flex items-center justify-center">
                            <Activity className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold">{prediction.playerName}</div>
                            <div className="text-sm text-yellow-400">{prediction.position} - {prediction.team}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-oracle-primary font-bold">{prediction.projectedPoints} pts</div>
                          <div className="text-xs text-oracle-primary">{prediction.confidence}% confidence</div>
                        </div>
                      </div>
                    ))}
                    <Button 
                      variant="outline"
                      className="w-full bg-oracle-primary/20 hover:bg-oracle-primary/30 border-oracle-primary/30 text-oracle-primary"
                      onClick={() => setLocation('/predictions')}
                    >
                      View All Predictions
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8 text-yellow-400">
                    <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No predictions available</p>
                    <p className="text-sm">Check back later for the latest AI insights</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Watchlist */}
            <Card className="glass-premium border-oracle-gold/30 hover-tilt" data-testid="card-watchlist">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="font-bold font-bold text-2xl text-oracle-gold neon-glow">Your Watchlist</span>
                  <Star className="h-6 w-6 text-oracle-gold" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                {watchlistLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : watchlist && watchlist.length > 0 ? (
                  <div className="space-y-4">
                    {watchlist.map((item: any, index: number) => (
                      <div 
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-oracle-dark/30 rounded-lg"
                        data-testid={`watchlist-${index}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-oracle-accent to-oracle-primary rounded-full flex items-center justify-center">
                            <Star className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold">{item.playerName}</div>
                            <div className="text-sm text-yellow-400">Added {new Date(item.createdAt).toLocaleDateString()}</div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-oracle-red hover:text-oracle-red/80">
                          Remove
                        </Button>
                      </div>
                    ))}
                    <Button 
                      variant="outline"
                      className="w-full bg-oracle-gold/20 hover:bg-oracle-gold/30 border-oracle-gold/30 text-oracle-gold"
                      onClick={() => setLocation('/players')}
                    >
                      Add Players
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8 text-yellow-400">
                    <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No players in your watchlist</p>
                    <p className="text-sm">Add players to track their performance</p>
                    <Button 
                      className="mt-4 bg-oracle-gold text-oracle-dark hover:bg-oracle-gold/90"
                      onClick={() => setLocation('/players')}
                    >
                      Add First Player
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Comprehensive AI Dashboard */}
          <div className="space-y-8 mb-12">
            {/* AI Performance Metrics */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI Performance Dashboard</span>
                  <Badge className="ml-auto bg-gradient-to-r from-oracle-accent to-oracle-primary text-white">
                    Real-Time Analysis
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="h-4 w-4 text-oracle-gold" />
                      <span className="text-sm font-semibold">Hit Rate</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-gold mb-1">87.3%</div>
                    <div className="text-xs text-yellow-400">Last 7 days</div>
                    <div className="mt-3 h-1 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-oracle-gold" style={{width: '87.3%'}}></div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Correct Calls</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">142</div>
                    <div className="text-xs text-yellow-400">This week</div>
                    <div className="mt-3 flex items-center gap-1 text-xs text-yellow-400">
                      <ArrowUp className="h-3 w-3" />
                      <span>+18% vs last week</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Confidence</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">92.1%</div>
                    <div className="text-xs text-yellow-400">Avg confidence</div>
                    <div className="mt-3 text-xs">Elite predictions only</div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="h-4 w-4 text-oracle-primary" />
                      <span className="text-sm font-semibold">Update Speed</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-primary mb-1">
                      {user?.subscriptionTier === 'gold' ? '30s' : user?.subscriptionTier === 'silver' ? '5m' : '15m'}
                    </div>
                    <div className="text-xs text-yellow-400">Refresh rate</div>
                    {user?.subscriptionTier === 'gold' && (
                      <Badge className="mt-3 bg-oracle-gold/20 text-oracle-gold text-xs">
                        Gold Speed
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Today's AI Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChartBar className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Today's AI Hot Takes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">🔥 Start Alert</span>
                      <Badge className="bg-blue-500/20 text-yellow-400">Must Start</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold">Puka Nacua (WR)</div>
                      <div className="text-xs text-yellow-400">AI confidence: 94% • Projected: 18.5 pts</div>
                      <div className="text-xs text-yellow-400">Matchup advantage vs weak secondary</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">⚠️ Sit Warning</span>
                      <Badge className="bg-red-500/20 text-red-400">Avoid</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold">Calvin Ridley (WR)</div>
                      <div className="text-xs text-yellow-400">AI confidence: 88% • Projected: 6.2 pts</div>
                      <div className="text-xs text-yellow-400">QB issues + tough matchup</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-oracle-gold/10 rounded-lg border border-oracle-gold/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">💎 Sleeper Pick</span>
                      <Badge className="bg-oracle-gold/20 text-oracle-gold">Hidden Gem</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold">Tank Dell (WR)</div>
                      <div className="text-xs text-yellow-400">AI confidence: 78% • Projected: 14.8 pts</div>
                      <div className="text-xs text-yellow-400">Volume spike expected</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-oracle-gold" />
                    <span className="font-bold">Championship Moves</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-oracle-dark/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Trade Target</span>
                      <Badge className="bg-oracle-accent/20 text-oracle-accent">Buy Low</Badge>
                    </div>
                    <div className="text-sm">
                      <div>Breece Hall (RB)</div>
                      <div className="text-xs text-yellow-400 mt-1">Value dip temporary • Elite upside ROS</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-oracle-dark/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Waiver Priority</span>
                      <Badge className="bg-purple-500/20 text-purple-400">Add Now</Badge>
                    </div>
                    <div className="text-sm">
                      <div>Kyren Williams (RB)</div>
                      <div className="text-xs text-yellow-400 mt-1">Lead back role • 20+ touches guaranteed</div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-oracle-dark/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Sell High</span>
                      <Badge className="bg-orange-500/20 text-orange-400">Peak Value</Badge>
                    </div>
                    <div className="text-sm">
                      <div>Mike Evans (WR)</div>
                      <div className="text-xs text-yellow-400 mt-1">Injury concerns • Declining targets</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Weekly Trend Analysis */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChartLine className="h-5 w-5 text-oracle-primary" />
                  <span className="font-bold">AI Weekly Projections</span>
                  {user?.subscriptionTier === 'gold' && (
                    <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                      Gold Exclusive
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-xs text-yellow-400 mb-2">QB of the Week</div>
                    <div className="font-bold text-oracle-primary">Josh Allen</div>
                    <div className="text-sm text-oracle-accent mt-1">32.4 pts projected</div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-yellow-400">
                      <TrendingUp className="h-3 w-3" />
                      <span>95% confidence</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-xs text-yellow-400 mb-2">RB of the Week</div>
                    <div className="font-bold text-oracle-primary">Christian McCaffrey</div>
                    <div className="text-sm text-oracle-accent mt-1">28.7 pts projected</div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-yellow-400">
                      <TrendingUp className="h-3 w-3" />
                      <span>92% confidence</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-xs text-yellow-400 mb-2">WR of the Week</div>
                    <div className="font-bold text-oracle-primary">Tyreek Hill</div>
                    <div className="text-sm text-oracle-accent mt-1">24.3 pts projected</div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-yellow-400">
                      <TrendingUp className="h-3 w-3" />
                      <span>88% confidence</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-xs text-yellow-400 mb-2">TE of the Week</div>
                    <div className="font-bold text-oracle-primary">Sam LaPorta</div>
                    <div className="text-sm text-oracle-accent mt-1">16.8 pts projected</div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-yellow-400">
                      <TrendingUp className="h-3 w-3" />
                      <span>81% confidence</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Chat Integration */}
            {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Ask Oracle AI</span>
                    {user.subscriptionTier === 'gold' && (
                      <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                        Gold Priority Support
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                    <div className="text-sm font-semibold mb-2">Quick Questions:</div>
                    <ul className="text-sm text-yellow-400 space-y-1">
                      <li>• "Who should I start this week?"</li>
                      <li>• "What's my optimal lineup?"</li>
                      <li>• "Should I make this trade?"</li>
                      <li>• "Who are the best waiver pickups?"</li>
                    </ul>
                  </div>
                  <AIChat />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Upgrade CTA for Bronze Users */}
          {(!user?.subscriptionTier || user?.subscriptionTier === 'bronze') && (
            <Card className="glass-dark border-oracle-gold/20 mb-12" data-testid="upgrade-cta">
              <CardContent className="p-8 text-center">
                <Crown className="h-16 w-16 mx-auto mb-6 text-oracle-gold" />
                <h3 className="font-bold font-bold text-2xl md:text-3xl mb-4">
                  Unlock Championship-Level Features
                </h3>
                <p className="text-lg text-yellow-400 mb-6">
                  Upgrade to Pro or Elite to access unlimited predictions, advanced analytics, and championship insights
                </p>
                <Button 
                  className="px-8 py-4 bg-oracle-gold text-oracle-dark hover:bg-oracle-gold/90 rounded-xl text-lg font-bold transition-all transform hover:scale-105"
                  data-testid="button-upgrade"
                  onClick={() => setLocation('/subscribe')}
                >
                  <Crown className="mr-2 h-5 w-5" />
                  Upgrade Now
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      <AIChatSidebar />
    </div>
  );
}

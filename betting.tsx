import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { Footer } from "@/components/Footer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign, TrendingUp, TrendingDown, Trophy, Zap, Brain, Target, AlertTriangle, ExternalLink, Sparkles, Lock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface GameOdds {
  gameId: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
  gameTime: string;
  spread: {
    home: number;
    away: number;
    homeOdds: string;
    awayOdds: string;
  };
  moneyline: {
    home: string;
    away: string;
  };
  total: {
    over: number;
    under: number;
    overOdds: string;
    underOdds: string;
  };
  aiPrediction: {
    recommendedBet: string;
    confidence: number;
    reasoning: string;
    edgePercentage: number;
  };
}

const bettingSites = [
  { name: "DraftKings", url: "https://www.draftkings.com", bonus: "$1,500 Deposit Bonus", color: "bg-green-600" },
  { name: "FanDuel", url: "https://www.fanduel.com", bonus: "$1,000 No Sweat First Bet", color: "bg-blue-600" },
  { name: "BetMGM", url: "https://www.betmgm.com", bonus: "$1,500 First Bet Insurance", color: "bg-yellow-600" },
  { name: "Caesars", url: "https://www.caesars.com", bonus: "$1,000 First Bet on Caesars", color: "bg-purple-600" },
  { name: "PointsBet", url: "https://www.pointsbet.com", bonus: "5 Risk-Free Bets up to $500", color: "bg-red-600" },
];

export default function Betting() {
  const [selectedWeek, setSelectedWeek] = useState("current");
  const [selectedBetType, setSelectedBetType] = useState("all");
  const { user } = useAuth();
  const { toast } = useToast();

  // Fetch real odds from The Odds API
  const { data: oddsData, isLoading } = useQuery<{ games: GameOdds[] }>({
    queryKey: ['/api/betting/odds/live'],
    refetchInterval: user?.subscriptionTier === 'gold' ? 30000 : 
                     user?.subscriptionTier === 'silver' ? 300000 : false,
  });
  
  // Check API usage
  const { data: apiUsage } = useQuery({
    queryKey: ['/api/betting/api-usage'],
    refetchInterval: 60000, // Check every minute
  });

  const handleBetClick = (site: string, game?: GameOdds) => {
    if (!user) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to access betting recommendations",
        variant: "destructive",
      });
      setTimeout(() => window.location.href = '/auth', 1000);
      return;
    }
    
    if (user.subscriptionTier === 'bronze') {
      toast({
        title: "Premium Feature",
        description: "Upgrade to Silver or Gold for AI-powered betting insights",
        variant: "destructive",
      });
      return;
    }

    // Track bet click for analytics
    toast({
      title: "Opening Betting Site",
      description: `Redirecting to ${site}...`,
    });
    
    // Open in new tab
    window.open(site, '_blank');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-400";
    if (confidence >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getEdgeColor = (edge: number) => {
    if (edge >= 10) return "bg-green-500/20 text-green-400 border-green-500/50";
    if (edge >= 5) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
    return "bg-red-500/20 text-red-400 border-red-500/50";
  };

  // Mock data for demonstration
  const mockGames: GameOdds[] = [
    {
      gameId: "1",
      homeTeam: "Buffalo Bills",
      awayTeam: "Kansas City Chiefs",
      gameTime: "8:20 PM ET",
      spread: {
        home: -3.5,
        away: 3.5,
        homeOdds: "-110",
        awayOdds: "-110"
      },
      moneyline: {
        home: "-165",
        away: "+140"
      },
      total: {
        over: 47.5,
        under: 47.5,
        overOdds: "-110",
        underOdds: "-110"
      },
      aiPrediction: {
        recommendedBet: "Bills -3.5",
        confidence: 78,
        reasoning: "Bills have covered in 7 of last 9 home games. Chiefs missing key defensive players.",
        edgePercentage: 8.5
      }
    },
    {
      gameId: "2",
      homeTeam: "San Francisco 49ers",
      awayTeam: "Dallas Cowboys",
      gameTime: "4:25 PM ET",
      spread: {
        home: -7,
        away: 7,
        homeOdds: "-110",
        awayOdds: "-110"
      },
      moneyline: {
        home: "-320",
        away: "+260"
      },
      total: {
        over: 45,
        under: 45,
        overOdds: "-105",
        underOdds: "-115"
      },
      aiPrediction: {
        recommendedBet: "Under 45",
        confidence: 85,
        reasoning: "Both teams playing elite defense. Weather conditions favor under.",
        edgePercentage: 12.3
      }
    },
    {
      gameId: "3",
      homeTeam: "Miami Dolphins",
      awayTeam: "Baltimore Ravens",
      gameTime: "1:00 PM ET",
      spread: {
        home: 2.5,
        away: -2.5,
        homeOdds: "-110",
        awayOdds: "-110"
      },
      moneyline: {
        home: "+120",
        away: "-140"
      },
      total: {
        over: 51,
        under: 51,
        overOdds: "-110",
        underOdds: "-110"
      },
      aiPrediction: {
        recommendedBet: "Ravens ML",
        confidence: 72,
        reasoning: "Ravens road warriors with 8-2 ATS record away. Dolphins struggle vs top defenses.",
        edgePercentage: 6.8
      }
    }
  ];

  const games = oddsData?.games || mockGames;
  const filteredGames = selectedBetType === 'all' ? games : 
    games.filter(game => {
      if (selectedBetType === 'spread') return game.aiPrediction.recommendedBet.includes('spread') || game.aiPrediction.recommendedBet.includes('+') || game.aiPrediction.recommendedBet.includes('-');
      if (selectedBetType === 'moneyline') return game.aiPrediction.recommendedBet.includes('ML');
      if (selectedBetType === 'total') return game.aiPrediction.recommendedBet.includes('Over') || game.aiPrediction.recommendedBet.includes('Under');
      return true;
    });

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      
      {/* Legal Disclaimer Banner */}
      <div className="bg-gray-900 border-b border-yellow-400/30 px-4 py-3 mt-20">
        <p className="text-sm text-center text-gray-300">
          <AlertTriangle className="inline h-4 w-4 mr-1 text-yellow-400" />
          All odds displayed are for informational and entertainment purposes only. We do not take bets. Users must comply with local laws.
        </p>
      </div>
      
      <div className="pt-8 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-bold font-bold text-4xl md:text-6xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]">
                  AI-Powered Vegas Odds
                </h1>
                <p className="text-xl text-yellow-400">
                  Championship-level betting insights with real-time AI analysis
                </p>
              </div>
              {apiUsage && (
                <Card className="bg-gray-900/80 border-yellow-500/30 p-3">
                  <div className="text-xs text-gray-400">API Credits</div>
                  <div className="text-sm font-bold text-yellow-400">
                    {(apiUsage as any)?.remaining || 500}/{(apiUsage as any)?.total || 500}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Resets {(apiUsage as any)?.resetDate ? new Date((apiUsage as any).resetDate).toLocaleDateString() : 'Monthly'}
                  </div>
                </Card>
              )}
            </div>
          </div>



          {/* Betting Sites */}
          <div className="mb-12">
            <Card className="glass-premium border-yellow-500/30">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center justify-between">
                  <span className="font-bold text-2xl text-yellow-400">Premium Sportsbooks</span>
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/50 px-4 py-1">
                    EXCLUSIVE BONUSES
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {bettingSites.map((site) => (
                    <div key={site.name} className="relative">
                      <Button
                        onClick={() => handleBetClick(site.url)}
                        className={`${site.color} w-full h-24 flex flex-col items-center justify-center hover:scale-105 transition-transform`}
                        data-testid={`betting-site-${site.name.toLowerCase()}`}
                      >
                        <span className="font-bold text-lg">{site.name}</span>
                        <span className="text-xs mt-1">{site.bonus}</span>
                        <ExternalLink className="h-4 w-4 absolute top-2 right-2" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Select value={selectedWeek} onValueChange={setSelectedWeek}>
              <SelectTrigger className="w-48 bg-oracle-dark/50 border-oracle-primary/30">
                <SelectValue placeholder="Select Week" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current Week</SelectItem>
                <SelectItem value="1">Week 1</SelectItem>
                <SelectItem value="2">Week 2</SelectItem>
                <SelectItem value="3">Week 3</SelectItem>
                <SelectItem value="playoffs">Playoffs</SelectItem>
                <SelectItem value="superbowl">Super Bowl</SelectItem>
              </SelectContent>
            </Select>

            <Tabs value={selectedBetType} onValueChange={setSelectedBetType} className="flex-1">
              <TabsList className="grid grid-cols-4">
                <TabsTrigger value="all">All Bets</TabsTrigger>
                <TabsTrigger value="spread">Spread</TabsTrigger>
                <TabsTrigger value="moneyline">Moneyline</TabsTrigger>
                <TabsTrigger value="total">Over/Under</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* DFS Insights - Gold Tier Only */}
          {user?.subscriptionTier === 'gold' && (
            <Card className="glass-premium border-yellow-500/30 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-500/20 to-transparent w-64 h-full" />
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-6 w-6 text-yellow-400" />
                    <span className="font-bold text-yellow-400">DFS Championship Insights</span>
                  </div>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50 animate-pulse">
                    GOLD EXCLUSIVE
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="draftkings" className="w-full">
                  <TabsList className="grid grid-cols-3 mb-4">
                    <TabsTrigger value="draftkings">DraftKings</TabsTrigger>
                    <TabsTrigger value="fanduel">FanDuel</TabsTrigger>
                    <TabsTrigger value="optimizer">AI Optimizer</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="draftkings" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-oracle-dark/50 rounded-lg p-4">
                        <h4 className="text-yellow-400 font-semibold mb-2 flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          Top DFS Plays - Week 18
                        </h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span>Josh Allen (QB)</span>
                            <div className="flex items-center gap-2">
                              <span className="text-green-400">$8,200</span>
                              <Badge className="bg-green-500/20 text-green-400 text-xs">35% Owned</Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Saquon Barkley (RB)</span>
                            <div className="flex items-center gap-2">
                              <span className="text-green-400">$7,800</span>
                              <Badge className="bg-green-500/20 text-green-400 text-xs">42% Owned</Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Ja'Marr Chase (WR)</span>
                            <div className="flex items-center gap-2">
                              <span className="text-green-400">$8,500</span>
                              <Badge className="bg-green-500/20 text-green-400 text-xs">28% Owned</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-oracle-dark/50 rounded-lg p-4">
                        <h4 className="text-yellow-400 font-semibold mb-2 flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Contrarian Plays
                        </h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span>Jordan Love (QB)</span>
                            <div className="flex items-center gap-2">
                              <span className="text-yellow-400">$6,800</span>
                              <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">8% Owned</Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>De'Von Achane (RB)</span>
                            <div className="flex items-center gap-2">
                              <span className="text-yellow-400">$6,200</span>
                              <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">5% Owned</Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Garrett Wilson (WR)</span>
                            <div className="flex items-center gap-2">
                              <span className="text-yellow-400">$6,900</span>
                              <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">11% Owned</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-oracle-primary/20 to-oracle-accent/20 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-yellow-400 font-semibold">AI GPP Lineup</h4>
                          <p className="text-sm text-gray-400">Optimized for tournament play</p>
                        </div>
                        <Button className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400">
                          Generate Lineup
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="fanduel" className="space-y-4">
                    <div className="text-center text-yellow-400">
                      <Brain className="h-12 w-12 mx-auto mb-2" />
                      <p>FanDuel optimizer calculating optimal lineups...</p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="optimizer" className="space-y-4">
                    <div className="bg-oracle-dark/50 rounded-lg p-6">
                      <h4 className="text-yellow-400 font-semibold mb-4">AI DFS Optimizer Settings</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span>Contest Type</span>
                          <Select defaultValue="gpp">
                            <SelectTrigger className="w-32 bg-oracle-dark/50">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="gpp">GPP</SelectItem>
                              <SelectItem value="cash">Cash</SelectItem>
                              <SelectItem value="h2h">Head-to-Head</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Salary Cap</span>
                          <span className="text-yellow-400">$50,000</span>
                        </div>
                        <Button className="w-full bg-gradient-to-r from-oracle-primary to-oracle-accent hover:opacity-90">
                          <Sparkles className="h-4 w-4 mr-2" />
                          Generate Championship Lineup
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}

          {/* Game Odds Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {filteredGames.map((game) => (
              <Card key={game.gameId} className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-lg">{game.awayTeam}</span>
                        <span className="text-yellow-400">@</span>
                        <span className="font-semibold text-lg">{game.homeTeam}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {game.gameTime}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-oracle-accent" />
                      <span className={`font-bold ${getConfidenceColor(game.aiPrediction.confidence)}`}>
                        {game.aiPrediction.confidence}% AI
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Betting Lines */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-xs text-yellow-400 mb-1">SPREAD</div>
                      <div className="bg-oracle-dark/50 rounded p-2">
                        <div className="text-sm">{game.awayTeam}: {game.spread.away > 0 ? '+' : ''}{game.spread.away}</div>
                        <div className="text-xs text-yellow-400">{game.spread.awayOdds}</div>
                      </div>
                      <div className="bg-oracle-dark/50 rounded p-2 mt-1">
                        <div className="text-sm">{game.homeTeam}: {game.spread.home > 0 ? '+' : ''}{game.spread.home}</div>
                        <div className="text-xs text-yellow-400">{game.spread.homeOdds}</div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-xs text-yellow-400 mb-1">MONEYLINE</div>
                      <div className="bg-oracle-dark/50 rounded p-2">
                        <div className="text-sm">{game.awayTeam}</div>
                        <div className="text-xs text-oracle-accent">{game.moneyline.away}</div>
                      </div>
                      <div className="bg-oracle-dark/50 rounded p-2 mt-1">
                        <div className="text-sm">{game.homeTeam}</div>
                        <div className="text-xs text-oracle-accent">{game.moneyline.home}</div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-xs text-yellow-400 mb-1">TOTAL</div>
                      <div className="bg-oracle-dark/50 rounded p-2">
                        <div className="text-sm">O {game.total.over}</div>
                        <div className="text-xs text-yellow-400">{game.total.overOdds}</div>
                      </div>
                      <div className="bg-oracle-dark/50 rounded p-2 mt-1">
                        <div className="text-sm">U {game.total.under}</div>
                        <div className="text-xs text-yellow-400">{game.total.underOdds}</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* AI Prediction */}
                  <div className="bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg p-4 border border-oracle-primary/30">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-yellow-400" />
                        <span className="font-bold text-yellow-400">AI PICK:</span>
                        <span className="font-bold text-lg">{game.aiPrediction.recommendedBet}</span>
                      </div>
                      <Badge className={getEdgeColor(game.aiPrediction.edgePercentage)}>
                        {game.aiPrediction.edgePercentage}% EDGE
                      </Badge>
                    </div>
                    <p className="text-sm text-yellow-400">{game.aiPrediction.reasoning}</p>
                    
                    <div className="flex gap-2 mt-3">
                      {bettingSites.slice(0, 3).map((site) => (
                        <Button
                          key={site.name}
                          size="sm"
                          variant="outline"
                          onClick={() => handleBetClick(site.url, game)}
                          className="flex-1 border-oracle-primary/30 hover:bg-oracle-primary/20"
                          data-testid={`bet-now-${site.name.toLowerCase()}`}
                        >
                          Bet on {site.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Premium Upsell for Bronze Users */}
          {user?.subscriptionTier === 'bronze' && (
            <Card className="glass-premium border-yellow-500/50 mb-8">
              <CardContent className="p-8 text-center">
                <Lock className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                <h3 className="font-bold text-2xl text-yellow-400 mb-2">Unlock Championship Betting</h3>
                <p className="text-yellow-400 mb-4">Get real-time AI predictions, expert analysis, and exclusive betting edges</p>
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold"
                  onClick={() => window.location.href = '/subscribe'}
                  data-testid="upgrade-betting"
                >
                  Upgrade to Premium
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Live Update Indicator */}
          {user?.subscriptionTier === 'gold' && (
            <div className="fixed bottom-6 right-6 bg-yellow-500/20 backdrop-blur-md rounded-full px-4 py-2 border border-yellow-500/50">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-yellow-400 rounded-full animate-pulse" />
                <span className="text-sm text-yellow-400">Live Updates (30s)</span>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Small disclaimer at bottom */}
      <div className="bg-gray-900/50 border-t border-red-400/20 py-3 px-6">
        <div className="max-w-7xl mx-auto text-xs text-gray-500 text-center space-y-1">
          <p>21+ to gamble | Gambling problem? Call 1-800-GAMBLER | Gamble responsibly | State restrictions apply</p>
          <p className="text-[10px]">Affiliate disclosure: We may receive compensation for referrals to sportsbooks</p>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
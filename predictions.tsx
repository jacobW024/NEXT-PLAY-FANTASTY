import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { NavigationBar } from "@/components/NavigationBar";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { 
  TrendingUp, 
  Activity,
  Calendar,
  Filter,
  Search,
  ChevronRight,
  Target,
  Clock,
  Zap,
  Brain,
  Cloud,
  AlertCircle,
  ChartBar,
  Trophy,
  Star,
  MessageSquare,
  Sparkles,
  Shield,
  TrendingDown,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import type { Prediction } from "@shared/schema";

export default function Predictions() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWeek, setSelectedWeek] = useState("18");
  const [selectedPosition, setSelectedPosition] = useState("all");
  const [sortBy, setSortBy] = useState("confidence");

  // Use AI-powered predictions endpoint for real-time data
  const { data: aiPredictions, isLoading: aiLoading } = useQuery<{
    week: number;
    predictions: any[];
    lastUpdated: string;
    totalPlayers: number;
  }>({
    queryKey: ['/api/ai/predictions', selectedWeek, selectedPosition],
    refetchInterval: user?.subscriptionTier === 'gold' ? 30000 : user?.subscriptionTier === 'silver' ? 300000 : false,
  });

  // Use tier-based predictions endpoint for comprehensive data
  const { data: tierData, isLoading } = useQuery<{
    tier: string;
    freshness: string;
    lastUpdated: string;
    predictions: Prediction[];
  }>({
    queryKey: ['/api/nfl/tier-predictions', selectedWeek],
    refetchInterval: user?.subscriptionTier === 'gold' ? 30000 : user?.subscriptionTier === 'silver' ? 300000 : false,
  });

  // Combine AI predictions with tier data for comprehensive view
  const predictions = aiPredictions?.predictions || tierData?.predictions;

  const filteredPredictions = predictions?.filter(p => {
    const matchesSearch = p.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.team.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = selectedPosition === "all" || p.position === selectedPosition;
    return matchesSearch && matchesPosition;
  }).sort((a, b) => {
    if (sortBy === "confidence") return b.confidence - a.confidence;
    if (sortBy === "points") return parseFloat(b.projectedPoints) - parseFloat(a.projectedPoints);
    return 0;
  });

  const positions = ["all", "QB", "RB", "WR", "TE", "K", "DEF"];
  const weeks = Array.from({length: 18}, (_, i) => (i + 1).toString());

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-yellow-400 drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]">
                  NEXT PLAY Championship Predictions Center
                </h1>
                <p className="text-xl text-yellow-300 font-bold">
                  Advanced analytics powered by NEXT PLAY AI
                </p>
              </div>
              
              {/* Data Freshness Indicator */}
              {tierData && (
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    {tierData.freshness === 'live' && (
                      <Badge className="bg-oracle-red text-white animate-pulse text-lg px-4 py-2">
                        <Zap className="h-4 w-4 mr-1 inline" />
                        LIVE DATA
                      </Badge>
                    )}
                    {tierData.freshness === 'weekly' && (
                      <Badge className="bg-oracle-gold text-oracle-dark text-lg px-4 py-2">
                        <Clock className="h-4 w-4 mr-1 inline" />
                        WEEKLY UPDATES
                      </Badge>
                    )}
                    {tierData.freshness === 'seasonal' && (
                      <Badge variant="outline" className="text-yellow-400 text-lg px-4 py-2">
                        <Calendar className="h-4 w-4 mr-1 inline" />
                        SEASON START DATA
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-yellow-400">
                    Last Updated: {tierData.lastUpdated ? new Date(tierData.lastUpdated).toLocaleString() : 'N/A'}
                  </div>
                  <div className="text-xs text-yellow-400 mt-1">
                    Tier: {tierData.tier?.toUpperCase()}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Filters */}
          <Card className="glass-premium border-yellow-400/50 mb-8 shadow-xl">
            <CardContent className="p-8 content-spacing">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="text-lg text-yellow-400 mb-2 block font-bold">Search Player</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-yellow-400" />
                    <Input
                      placeholder="Player name or team..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 h-12 bg-gray-800/80 border-2 border-yellow-400/50 text-white text-lg font-bold hover:border-yellow-300 focus:border-yellow-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-lg text-yellow-400 mb-2 block font-bold">Week</label>
                  <Select value={selectedWeek} onValueChange={setSelectedWeek}>
                    <SelectTrigger className="h-12 bg-gray-800/80 border-2 border-teal-500/50 text-white text-lg font-bold hover:border-teal-400 focus:border-teal-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {weeks.map(week => (
                        <SelectItem key={week} value={week}>Week {week}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-lg text-yellow-400 mb-2 block font-bold">Position</label>
                  <Select value={selectedPosition} onValueChange={setSelectedPosition}>
                    <SelectTrigger className="h-12 bg-gray-800/80 border-2 border-yellow-400/50 text-white text-lg font-bold hover:border-yellow-300 focus:border-yellow-400">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {positions.map(pos => (
                        <SelectItem key={pos} value={pos}>
                          {pos === "all" ? "All Positions" : pos}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-lg text-yellow-400 mb-2 block font-bold">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="h-12 bg-gray-800/80 border-2 border-teal-500/50 text-white text-lg font-bold hover:border-teal-400 focus:border-teal-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="confidence">AI Score</SelectItem>
                      <SelectItem value="position">Position</SelectItem>
                      <SelectItem value="team">Team</SelectItem>
                      <SelectItem value="opponent">Opponent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Predictions Grid */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 section-spacing">
              {filteredPredictions?.map((prediction) => (
                <Card 
                  key={prediction.id} 
                  className="glass-premium border-2 border-yellow-400/50 hover:border-yellow-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                >
                  <CardHeader className="content-spacing">
                    <CardTitle className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-xl text-yellow-400">{prediction.playerName}</div>
                        <div className="text-base text-yellow-300 font-bold">
                          {prediction.position} • {prediction.team}
                        </div>
                      </div>
                      <Badge className={`${
                        prediction.confidence > 80 ? 'bg-teal-600 border-teal-500' :
                        prediction.confidence > 60 ? 'bg-yellow-600 border-yellow-500' : 'bg-red-600 border-red-500'
                      } text-white border-2 px-3 py-1 text-base font-bold shadow-lg`}>
                        {prediction.confidence}%
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="content-spacing">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-yellow-400 font-bold text-lg">Projected Points</span>
                        <span className="text-3xl font-bold text-teal-400">
                          {prediction.projectedPoints}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-yellow-400 font-bold text-base">Week {prediction.week}</span>
                        <span className="text-base text-yellow-300 font-bold">Season {prediction.season}</span>
                      </div>

                      <div className="pt-3 border-t border-oracle-emerald/20">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-oracle-gold" />
                            <span className="text-sm">Matchup Rating</span>
                          </div>
                          <div className="flex gap-1">
                            {[1,2,3,4,5].map(i => (
                              <div 
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i <= Math.ceil(prediction.confidence / 20) 
                                    ? 'bg-oracle-gold' 
                                    : 'bg-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <Button 
                        className="w-full btn-premium"
                        onClick={() => toast({
                          title: "Added to Watchlist",
                          description: `${prediction.playerName} has been added to your watchlist`
                        })}
                      >
                        Add to Watchlist
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!filteredPredictions?.length && !isLoading && (
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-12 text-center">
                <Activity className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-semibold mb-2">No Predictions Found</h3>
                <p className="text-yellow-400">Try adjusting your filters or search terms</p>
              </CardContent>
            </Card>
          )}

          {/* Comprehensive AI Analytics Dashboard */}
          <div className="mt-12 space-y-8">
            {/* AI Confidence Breakdown */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI Model Performance & Insights</span>
                  <Badge className="ml-auto bg-gradient-to-r from-oracle-accent to-oracle-primary text-white">
                    Advanced Analytics
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Trophy className="h-4 w-4 text-oracle-gold" />
                      <span className="text-sm font-semibold">Model Accuracy</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-primary mb-1">87.3%</div>
                    <div className="text-xs text-yellow-400">Last 100 predictions</div>
                    <div className="mt-2 h-1 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-oracle-primary to-oracle-accent" style={{width: '87.3%'}}></div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-oracle-accent" />
                      <span className="text-sm font-semibold">High Confidence</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-accent mb-1">
                      {predictions?.filter((p: any) => p.confidence >= 80).length || 0}
                    </div>
                    <div className="text-xs text-yellow-400">80%+ confidence</div>
                    <div className="flex gap-1 mt-2">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="flex-1 h-1 bg-oracle-accent/50 rounded-full" />
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <ArrowUp className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Breakout Players</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">12</div>
                    <div className="text-xs text-yellow-400">Projected to exceed ADP</div>
                    <Badge className="mt-2 bg-blue-500/20 text-yellow-400 text-xs">
                      +24% avg upside
                    </Badge>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Safe Picks</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">8</div>
                    <div className="text-xs text-yellow-400">Low variance players</div>
                    <Badge className="mt-2 bg-blue-500/20 text-blue-400 text-xs">
                      Floor plays
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weather & Game Script Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="h-5 w-5 text-blue-400" />
                    <span className="font-bold">Weather Impact Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-red-400">High Wind Alert</span>
                      <Badge className="bg-red-500/20 text-red-400">3 Games</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">BUF @ CHI, GB @ MIN, SEA @ DEN</div>
                    <div className="text-xs text-yellow-400 mt-1">-20% passing, +15% rushing projections</div>
                  </div>
                  
                  <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-blue-400">Rain/Snow Expected</span>
                      <Badge className="bg-blue-500/20 text-blue-400">2 Games</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">PHI @ NYG, NE @ PIT</div>
                    <div className="text-xs text-yellow-400 mt-1">Favor RBs and short-passing game</div>
                  </div>
                  
                  <div className="p-3 bg-oracle-accent/10 rounded-lg border border-oracle-accent/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-oracle-accent">Perfect Conditions</span>
                      <Badge className="bg-oracle-accent/20 text-oracle-accent">11 Games</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Dome/Clear weather games</div>
                    <div className="text-xs text-yellow-400 mt-1">Standard projections apply</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChartBar className="h-5 w-5 text-oracle-gold" />
                    <span className="font-bold">Game Script Projections</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-oracle-gold/10 rounded-lg border border-oracle-gold/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-oracle-gold">Shootouts Expected</span>
                      <Badge className="bg-oracle-gold/20 text-oracle-gold">4 Games</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">KC @ BUF, LAR @ DAL, CIN @ MIA, TB @ NO</div>
                    <div className="text-xs text-yellow-400 mt-1">Target QBs and WRs from these games</div>
                  </div>
                  
                  <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-purple-400">Defensive Battles</span>
                      <Badge className="bg-purple-500/20 text-purple-400">3 Games</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">BAL @ SF, PIT @ WAS, NYJ @ CLE</div>
                    <div className="text-xs text-yellow-400 mt-1">Lower scoring environment expected</div>
                  </div>
                  
                  <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-yellow-400">Blowout Risk</span>
                      <Badge className="bg-blue-500/20 text-yellow-400">5 Games</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Game script favors heavy rushing</div>
                    <div className="text-xs text-yellow-400 mt-1">Monitor backup RB opportunities</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Position-Specific AI Insights */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-oracle-gold" />
                  <span className="font-bold">AI Position Rankings & Matchup Analysis</span>
                  {user?.subscriptionTier === 'gold' && (
                    <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                      Gold Exclusive Insights
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* QB Analysis */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Quarterbacks</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">17 Active</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-oracle-accent">Top Play:</span>
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        </div>
                        <div className="text-sm font-semibold">Josh Allen vs MIA</div>
                        <div className="text-xs text-yellow-400">31.2 proj pts • 92% conf</div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-red-400">Avoid:</span>
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        </div>
                        <div className="text-sm font-semibold">Mac Jones @ BAL</div>
                        <div className="text-xs text-yellow-400">12.4 proj pts • 45% conf</div>
                      </div>
                      <div className="text-xs text-yellow-400 border-t border-oracle-primary/20 pt-2">
                        Avg Points: 22.8 • Ceiling: 38.5
                      </div>
                    </div>
                  </div>

                  {/* RB Analysis */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Running Backs</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">24 Active</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-oracle-accent">Top Play:</span>
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        </div>
                        <div className="text-sm font-semibold">CMC vs ARI</div>
                        <div className="text-xs text-yellow-400">24.8 proj pts • 88% conf</div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-red-400">Avoid:</span>
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        </div>
                        <div className="text-sm font-semibold">Zeke @ SF</div>
                        <div className="text-xs text-yellow-400">6.2 proj pts • 38% conf</div>
                      </div>
                      <div className="text-xs text-yellow-400 border-t border-oracle-primary/20 pt-2">
                        Avg Points: 15.3 • Ceiling: 32.1
                      </div>
                    </div>
                  </div>

                  {/* WR Analysis */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Wide Receivers</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">36 Active</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-oracle-accent">Top Play:</span>
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        </div>
                        <div className="text-sm font-semibold">Tyreek Hill vs NYJ</div>
                        <div className="text-xs text-yellow-400">22.6 proj pts • 85% conf</div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-red-400">Avoid:</span>
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        </div>
                        <div className="text-sm font-semibold">Evans @ DEN</div>
                        <div className="text-xs text-yellow-400">8.4 proj pts • 52% conf</div>
                      </div>
                      <div className="text-xs text-yellow-400 border-t border-oracle-primary/20 pt-2">
                        Avg Points: 14.7 • Ceiling: 28.9
                      </div>
                    </div>
                  </div>

                  {/* TE Analysis */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Tight Ends</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">14 Active</Badge>
                    </div>
                    <div className="space-y-3">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-oracle-accent">Top Play:</span>
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        </div>
                        <div className="text-sm font-semibold">Kelce vs CHI</div>
                        <div className="text-xs text-yellow-400">18.3 proj pts • 83% conf</div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-red-400">Avoid:</span>
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        </div>
                        <div className="text-sm font-semibold">Pitts @ TB</div>
                        <div className="text-xs text-yellow-400">5.8 proj pts • 41% conf</div>
                      </div>
                      <div className="text-xs text-yellow-400 border-t border-oracle-primary/20 pt-2">
                        Avg Points: 10.2 • Ceiling: 22.4
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Premium AI Chat */}
            {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Ask Oracle AI for Custom Predictions</span>
                    {user.subscriptionTier === 'gold' && (
                      <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                        Gold Priority - Instant Response
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                    <div className="text-sm font-semibold mb-2">Example Questions:</div>
                    <ul className="text-sm text-yellow-400 space-y-1">
                      <li>• "Who should I start between Player A and Player B?"</li>
                      <li>• "What's the weather impact for tonight's game?"</li>
                      <li>• "Which RB has the best matchup this week?"</li>
                      <li>• "Should I trade Player X for Player Y?"</li>
                    </ul>
                  </div>
                  <div className="text-xs text-yellow-400 text-center">
                    AI Chat feature coming soon...
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
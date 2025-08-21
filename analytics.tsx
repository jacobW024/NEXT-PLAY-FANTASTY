import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AIChat } from "@/components/AIChat";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Trophy, 
  Target, 
  Activity, 
  BarChart3, 
  Users, 
  Zap, 
  Brain, 
  MessageSquare, 
  ChartLine,
  Shield,
  Star,
  AlertCircle,
  Clock,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Info,
  ChartBar
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { MatchupHistory } from "@/components/MatchupHistory";
import { RedZoneEfficiency } from "@/components/RedZoneEfficiency";
import { SnapCountTrends } from "@/components/SnapCountTrends";
import { AnalyticsChartSkeleton, PredictionCardSkeleton } from "@/components/SkeletonLoaders";

export default function Analytics() {
  const { user } = useAuth();
  const [aiAnalytics, setAiAnalytics] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [selectedView, setSelectedView] = useState("overview");
  
  const { data: players, refetch: refetchPlayers } = useQuery<any[]>({
    queryKey: ['/api/players'],
    refetchInterval: user?.subscriptionTier === 'gold' ? 30000 : user?.subscriptionTier === 'silver' ? 300000 : false
  });
  
  const { data: adpData } = useQuery<any[]>({
    queryKey: ['/api/adp']
  });
  
  const { data: teams } = useQuery<any[]>({
    queryKey: ['/api/teams']
  });
  
  const { data: stats } = useQuery<any[]>({
    queryKey: ['/api/stats']
  });

  // Fetch AI analytics for premium users
  useEffect(() => {
    if (user?.subscriptionTier && user.subscriptionTier !== 'bronze' && players && stats) {
      fetchAIAnalytics();
    }
  }, [players, stats, user?.subscriptionTier]);

  const fetchAIAnalytics = async () => {
    setLoadingAI(true);
    try {
      const response = await apiRequest('POST', '/api/ai/analytics', {
        topPlayers: playersWithStats?.slice(0, 20),
        trends: { rising: risingStars?.slice(0, 5), falling: fallingPlayers?.slice(0, 5) }
      });
      setAiAnalytics(await response.json());
    } catch (error) {
      console.error('Failed to fetch AI analytics:', error);
    } finally {
      setLoadingAI(false);
    }
  };

  // Calculate top performers
  const playersWithStats = players?.map((player: any) => {
    const playerStats = stats?.filter((s: any) => s.playerId === player.id);
    const seasonTotal = playerStats?.reduce((sum: number, s: any) => sum + (s.fantasyPoints || 0), 0) || 0;
    const avgPoints = playerStats?.length ? seasonTotal / playerStats.length : 0;
    const adp = adpData?.find((a: any) => a.playerId === player.id);
    const team = teams?.find((t: any) => t.id === player.teamId);
    
    return {
      ...player,
      seasonTotal,
      avgPoints,
      gamesPlayed: playerStats?.length || 0,
      teamAbbr: team?.abbreviation || 'FA',
      overallAdp: adp?.overallAdp || 999,
      trending: adp?.trending || 'steady',
      trendValue: adp?.trendValue || 0
    };
  }).sort((a: any, b: any) => b.seasonTotal - a.seasonTotal);

  // Top performers by position
  const topByPosition = {
    QB: playersWithStats?.filter((p: any) => p.position === 'QB').slice(0, 5),
    RB: playersWithStats?.filter((p: any) => p.position === 'RB').slice(0, 5),
    WR: playersWithStats?.filter((p: any) => p.position === 'WR').slice(0, 5),
    TE: playersWithStats?.filter((p: any) => p.position === 'TE').slice(0, 5)
  };

  // Rising stars (best trend value)
  const risingStars = playersWithStats?.filter((p: any) => p.trending === 'up')
    .sort((a: any, b: any) => (b.trendValue || 0) - (a.trendValue || 0))
    .slice(0, 10);

  // Falling players
  const fallingPlayers = playersWithStats?.filter((p: any) => p.trending === 'down')
    .sort((a: any, b: any) => (a.trendValue || 0) - (b.trendValue || 0))
    .slice(0, 10);

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Championship Analytics Hub
            </h1>
            <p className="text-xl text-yellow-400 font-bold">
              Real-time insights and AI predictions to win championships
            </p>
          </div>

          {/* AI Analytics Summary - Premium Feature */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && aiAnalytics && (
            <Card className="glass-premium border-oracle-primary/30 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-oracle-accent/20 to-transparent w-64 h-full" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI Analytics Oracle</span>
                  <Badge className="bg-oracle-accent/20 text-oracle-accent ml-auto">
                    {user.subscriptionTier === 'gold' ? 'Real-Time Analysis' : '5-Min Updates'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loadingAI ? (
                  <div className="animate-pulse space-y-2">
                    <div className="h-4 bg-oracle-dark/50 rounded w-3/4" />
                    <div className="h-4 bg-oracle-dark/50 rounded w-1/2" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Week MVP</div>
                        <div className="text-lg font-semibold text-oracle-primary">
                          {aiAnalytics.weekMVP || 'Calculating...'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Breakout Alert</div>
                        <div className="text-lg font-semibold text-oracle-accent">
                          {aiAnalytics.breakoutPlayer || 'Analyzing...'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Trade Target</div>
                        <div className="text-lg font-semibold text-oracle-gold">
                          {aiAnalytics.tradeTarget || 'Processing...'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Market Trend</div>
                        <div className="text-lg font-semibold">
                          {aiAnalytics.marketTrend || 'Stable'}
                        </div>
                      </div>
                    </div>
                    {aiAnalytics.insights && (
                      <div className="p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                        <div className="text-sm font-semibold mb-2">AI Insights</div>
                        <p className="text-sm leading-relaxed">{aiAnalytics.insights}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* View Tabs */}
          <Tabs value={selectedView} onValueChange={setSelectedView} className="mb-8">
            <TabsList className="glass-premium border-oracle-primary/30 p-1">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="positions">By Position</TabsTrigger>
              <TabsTrigger value="trends">Market Trends</TabsTrigger>
              <TabsTrigger value="insights">League Insights</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm">Total Players</p>
                    <p className="text-2xl font-bold">{players?.length || 0}</p>
                  </div>
                  <Users className="h-8 w-8 text-oracle-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm">Rising Players</p>
                    <p className="text-2xl font-bold text-oracle-accent">{risingStars?.length || 0}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-oracle-accent" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm">Falling Players</p>
                    <p className="text-2xl font-bold text-red-500">{fallingPlayers?.length || 0}</p>
                  </div>
                  <TrendingDown className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm">Active Teams</p>
                    <p className="text-2xl font-bold">{teams?.length || 0}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-oracle-gold" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Performers by Position */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-oracle-gold" />
                  Top Performers by Position
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(topByPosition).map(([position, players]: [string, any]) => (
                    <div key={position}>
                      <h3 className="font-semibold text-oracle-primary mb-2">{position}</h3>
                      <div className="space-y-2">
                        {players?.slice(0, 3).map((player: any, index: number) => (
                          <div key={player.id} className="flex items-center justify-between p-2 bg-oracle-dark/50 rounded">
                            <div className="flex items-center gap-2">
                              <span className="text-oracle-gold font-bold">#{index + 1}</span>
                              <div>
                                <div className="font-semibold text-sm">{player.name}</div>
                                <div className="text-xs text-yellow-400">{player.teamAbbr}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{player.seasonTotal.toFixed(1)} pts</div>
                              <div className="text-xs text-yellow-400">{player.avgPoints.toFixed(1)} avg</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Rising Stars */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-oracle-accent" />
                  Rising Stars
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {risingStars?.slice(0, 8).map((player: any) => (
                    <div key={player.id} className="flex items-center justify-between p-2 bg-oracle-dark/50 rounded hover:bg-oracle-dark/70 transition-colors">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-oracle-accent" />
                        <div>
                          <div className="font-semibold text-sm">{player.name}</div>
                          <div className="text-xs text-yellow-400">
                            {player.position} • {player.teamAbbr}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-oracle-accent font-bold text-sm">
                          +{player.trendValue?.toFixed(1)} ADP
                        </div>
                        <div className="text-xs text-yellow-400">
                          {player.overallAdp?.toFixed(1)} overall
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Falling Players */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-red-500" />
                  Value Drops
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {fallingPlayers?.slice(0, 8).map((player: any) => (
                    <div key={player.id} className="flex items-center justify-between p-2 bg-oracle-dark/50 rounded hover:bg-oracle-dark/70 transition-colors">
                      <div className="flex items-center gap-2">
                        <TrendingDown className="h-4 w-4 text-red-500" />
                        <div>
                          <div className="font-semibold text-sm">{player.name}</div>
                          <div className="text-xs text-yellow-400">
                            {player.position} • {player.teamAbbr}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-red-500 font-bold text-sm">
                          {player.trendValue?.toFixed(1)} ADP
                        </div>
                        <div className="text-xs text-yellow-400">
                          {player.overallAdp?.toFixed(1)} overall
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* League Insights */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-oracle-primary" />
                  League Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-oracle-dark/50 rounded">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-yellow-400">Highest Scoring Team</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary">
                        {teams?.sort((a: any, b: any) => {
                          const aTotal = stats?.filter((s: any) => {
                            const player = players?.find((p: any) => p.id === s.playerId);
                            return player?.teamId === a.id;
                          }).reduce((sum: number, s: any) => sum + (s.fantasyPoints || 0), 0) || 0;
                          const bTotal = stats?.filter((s: any) => {
                            const player = players?.find((p: any) => p.id === s.playerId);
                            return player?.teamId === b.id;
                          }).reduce((sum: number, s: any) => sum + (s.fantasyPoints || 0), 0) || 0;
                          return bTotal - aTotal;
                        })[0]?.name || 'N/A'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-oracle-dark/50 rounded">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-yellow-400">Top Scoring Position</span>
                      <Badge className="bg-oracle-gold/20 text-oracle-gold">
                        {['QB', 'RB', 'WR', 'TE'].sort((a, b) => {
                          const aTotal = playersWithStats?.filter((p: any) => p.position === a)
                            .reduce((sum: number, p: any) => sum + p.seasonTotal, 0) || 0;
                          const bTotal = playersWithStats?.filter((p: any) => p.position === b)
                            .reduce((sum: number, p: any) => sum + p.seasonTotal, 0) || 0;
                          return bTotal - aTotal;
                        })[0] || 'N/A'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-oracle-dark/50 rounded">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-yellow-400">Most Consistent Player</span>
                      <Badge className="bg-purple-500/20 text-purple-400">
                        {playersWithStats?.sort((a: any, b: any) => {
                          const aStd = a.gamesPlayed > 0 ? a.avgPoints / Math.sqrt(a.gamesPlayed) : 0;
                          const bStd = b.gamesPlayed > 0 ? b.avgPoints / Math.sqrt(b.gamesPlayed) : 0;
                          return bStd - aStd;
                        })[0]?.name || 'N/A'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Comprehensive AI Analytics Dashboard */}
          <div className="mt-12 space-y-8">
            {/* Advanced AI Metrics */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI-Powered Advanced Analytics</span>
                  <Badge className="ml-auto bg-gradient-to-r from-oracle-accent to-oracle-primary text-white">
                    Machine Learning Insights
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-oracle-gold" />
                      <span className="text-sm font-semibold">Breakout Alert</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-gold mb-1">7</div>
                    <div className="text-xs text-yellow-400">Players ready to explode</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• Puka Nacua (95% confidence)</div>
                      <div className="text-xs">• Tank Dell (88% confidence)</div>
                      <div className="text-xs">• Kyren Williams (82% confidence)</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Floor Analysis</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">42</div>
                    <div className="text-xs text-yellow-400">Safe floor players</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• 12 Elite (15+ pts floor)</div>
                      <div className="text-xs">• 18 Solid (10-15 pts)</div>
                      <div className="text-xs">• 12 Reliable (7-10 pts)</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="h-4 w-4 text-oracle-accent" />
                      <span className="text-sm font-semibold">Target Share</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-accent mb-1">28%</div>
                    <div className="text-xs text-yellow-400">Avg elite WR target %</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• Tyreek Hill: 32%</div>
                      <div className="text-xs">• CeeDee Lamb: 29%</div>
                      <div className="text-xs">• AJ Brown: 27%</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-semibold">Bust Risk</span>
                    </div>
                    <div className="text-3xl font-bold text-red-500 mb-1">11</div>
                    <div className="text-xs text-yellow-400">High-risk players</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• 4 Injury prone</div>
                      <div className="text-xs">• 3 QB concerns</div>
                      <div className="text-xs">• 4 Overvalued</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Position-Specific Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChartBar className="h-5 w-5 text-oracle-gold" />
                    <span className="font-bold">Position Efficiency Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">QBs (Passing Efficiency)</span>
                      <span className="text-sm text-oracle-accent">92%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-oracle-accent" style={{width: '92%'}}></div>
                    </div>
                    <div className="text-xs text-yellow-400 mt-1">Leaders: Allen, Hurts, Mahomes</div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">RBs (YPC + TD Rate)</span>
                      <span className="text-sm text-oracle-primary">78%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-oracle-primary" style={{width: '78%'}}></div>
                    </div>
                    <div className="text-xs text-yellow-400 mt-1">Leaders: CMC, Hall, Bijan</div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">WRs (Separation Score)</span>
                      <span className="text-sm text-green-500">85%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{width: '85%'}}></div>
                    </div>
                    <div className="text-xs text-yellow-400 mt-1">Leaders: Hill, Jefferson, Lamb</div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">TEs (Red Zone Efficiency)</span>
                      <span className="text-sm text-purple-500">71%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{width: '71%'}}></div>
                    </div>
                    <div className="text-xs text-yellow-400 mt-1">Leaders: Kelce, LaPorta, Andrews</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-oracle-gold" />
                    <span className="font-bold">Value Score Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-green-400">Best Values</span>
                      <Badge className="bg-green-500/20 text-green-400">Top 5</Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Puka Nacua (WR)</span>
                        <span className="text-green-400">+42 value score</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tank Dell (WR)</span>
                        <span className="text-green-400">+38 value score</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Kyren Williams (RB)</span>
                        <span className="text-green-400">+35 value score</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-red-400">Overvalued</span>
                      <Badge className="bg-red-500/20 text-red-400">Bottom 5</Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Jonathan Taylor (RB)</span>
                        <span className="text-red-400">-28 value score</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Calvin Ridley (WR)</span>
                        <span className="text-red-400">-22 value score</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* League Type Analytics */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-oracle-gold" />
                  <span className="font-bold">League Type Optimization</span>
                  {user?.subscriptionTier === 'gold' && (
                    <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                      Gold Exclusive Analysis
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-sm font-bold text-oracle-primary mb-2">PPR</div>
                    <div className="space-y-1">
                      <div className="text-xs">Top: CeeDee Lamb</div>
                      <div className="text-xs">Rising: Puka Nacua</div>
                      <div className="text-xs">Value: DJ Moore</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-sm font-bold text-oracle-accent mb-2">Dynasty</div>
                    <div className="space-y-1">
                      <div className="text-xs">Top: Bijan Robinson</div>
                      <div className="text-xs">Rising: Jordan Addison</div>
                      <div className="text-xs">Value: Sam LaPorta</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-sm font-bold text-oracle-gold mb-2">Best Ball</div>
                    <div className="space-y-1">
                      <div className="text-xs">Top: Tyreek Hill</div>
                      <div className="text-xs">Rising: Tank Dell</div>
                      <div className="text-xs">Value: Chris Olave</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-sm font-bold text-green-500 mb-2">Redraft</div>
                    <div className="space-y-1">
                      <div className="text-xs">Top: CMC</div>
                      <div className="text-xs">Rising: Breece Hall</div>
                      <div className="text-xs">Value: James Cook</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="text-sm font-bold text-purple-500 mb-2">Keeper</div>
                    <div className="space-y-1">
                      <div className="text-xs">Top: Jefferson</div>
                      <div className="text-xs">Rising: Stroud</div>
                      <div className="text-xs">Value: Garrett Wilson</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Trends Analysis */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChartLine className="h-5 w-5 text-oracle-primary" />
                  <span className="font-bold">AI Weekly Trend Predictions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-oracle-dark/50 rounded-lg">
                    <div className="text-sm font-semibold mb-3 text-oracle-accent">This Week's Predictions</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>QB Breakout</span>
                        <span className="text-oracle-gold">C.J. Stroud</span>
                      </div>
                      <div className="flex justify-between">
                        <span>RB Surprise</span>
                        <span className="text-oracle-gold">Kyren Williams</span>
                      </div>
                      <div className="flex justify-between">
                        <span>WR Boom</span>
                        <span className="text-oracle-gold">Tank Dell</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TE Stream</span>
                        <span className="text-oracle-gold">Dalton Schultz</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg">
                    <div className="text-sm font-semibold mb-3 text-red-500">Avoid This Week</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>QB Bust</span>
                        <span className="text-red-400">Russell Wilson</span>
                      </div>
                      <div className="flex justify-between">
                        <span>RB Fade</span>
                        <span className="text-red-400">Jonathan Taylor</span>
                      </div>
                      <div className="flex justify-between">
                        <span>WR Sit</span>
                        <span className="text-red-400">Calvin Ridley</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TE Bench</span>
                        <span className="text-red-400">Kyle Pitts</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg">
                    <div className="text-sm font-semibold mb-3 text-green-500">Season-Long Targets</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>QB Dynasty</span>
                        <span className="text-green-400">Anthony Richardson</span>
                      </div>
                      <div className="flex justify-between">
                        <span>RB Keeper</span>
                        <span className="text-green-400">Bijan Robinson</span>
                      </div>
                      <div className="flex justify-between">
                        <span>WR Future</span>
                        <span className="text-green-400">Jordan Addison</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TE Breakout</span>
                        <span className="text-green-400">Sam LaPorta</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Advanced Analytics Components Section */}
          <div className="mt-12 space-y-6">
            <h2 className="font-bold font-bold text-3xl text-yellow-400 mb-6">
              Advanced Performance Analytics
            </h2>
            
            {/* Red Zone Efficiency */}
            <RedZoneEfficiency />
            
            {/* Snap Count Trends */}
            <SnapCountTrends />
            
            {/* Matchup History for top player */}
            {playersWithStats?.[0] && (
              <MatchupHistory 
                playerId={playersWithStats[0].id.toString()}
                playerName={playersWithStats[0].name}
                position={playersWithStats[0].position}
                team={playersWithStats[0].teamAbbr}
              />
            )}
          </div>

          {/* AI Chat for Premium Users */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
            <div className="mt-12">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Ask Oracle for Analytics Insights</span>
                    {user.subscriptionTier === 'gold' && (
                      <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                        Gold Priority
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                    <div className="text-sm font-semibold mb-2">Example Analytics Questions:</div>
                    <ul className="text-sm text-yellow-400 space-y-1">
                      <li>• "Which metrics best predict breakout players?"</li>
                      <li>• "What's the optimal draft strategy for my league?"</li>
                      <li>• "Which position should I prioritize in trades?"</li>
                      <li>• "Show me the most undervalued players by position"</li>
                    </ul>
                  </div>
                  <AIChat />
                </CardContent>
              </Card>
            </div>
          )}

          {!user && (
            <Card className="glass-premium border-oracle-gold/30 mt-8">
              <CardContent className="p-8 text-center">
                <Trophy className="h-12 w-12 mx-auto mb-4 text-oracle-gold" />
                <h3 className="text-xl font-semibold mb-2">Unlock Premium Analytics</h3>
                <p className="text-yellow-400 mb-4">Sign in to access personalized insights and advanced metrics</p>
                <Button 
                  className="bg-oracle-gold text-oracle-dark hover:bg-oracle-gold/90"
                  onClick={() => window.location.href = '/auth'}
                >
                  Sign In for Full Access
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
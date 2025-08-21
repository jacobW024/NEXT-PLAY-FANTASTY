import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { AIChat } from "@/components/AIChat";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, TrendingUp, TrendingDown, Activity, Trophy, Star, AlertCircle, Brain, MessageSquare, Target, ChartBar, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";

interface Player {
  id: number;
  name: string;
  teamId: number;
  position: string;
}

interface WatchlistItem {
  id: number;
  playerId: string;
  playerName: string;
  notes?: string;
  createdAt: string;
}

export default function Watchlist() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [selectedSort, setSelectedSort] = useState("adp");
  
  const { data: watchlist, isLoading, refetch } = useQuery<WatchlistItem[]>({
    queryKey: ['/api/watchlist'],
    enabled: !!user,
    refetchInterval: user?.subscriptionTier === 'gold' ? 30000 : user?.subscriptionTier === 'silver' ? 300000 : false
  });
  
  const { data: players } = useQuery<Player[]>({
    queryKey: ['/api/players']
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

  // Fetch AI insights for watchlist
  useEffect(() => {
    if (user?.subscriptionTier && user.subscriptionTier !== 'bronze' && watchlist && watchlist.length > 0) {
      fetchAIInsights();
    }
  }, [watchlist, user?.subscriptionTier]);

  const fetchAIInsights = async () => {
    if (!watchlist || watchlist.length === 0) return;
    setLoadingAI(true);
    try {
      const response = await apiRequest('POST', '/api/ai/watchlist-insights', {
        watchlistItems: watchlist.slice(0, 10) // Analyze up to 10 players
      });
      setAiInsights(await response.json());
    } catch (error) {
      console.error('Failed to fetch AI insights:', error);
    } finally {
      setLoadingAI(false);
    }
  };

  // Enrich watchlist with player data
  const enrichedWatchlist = watchlist?.map((item) => {
    const player = players?.find((p) => p.id.toString() === item.playerId);
    const adp = adpData?.find((a: any) => a.playerId === parseInt(item.playerId));
    const team = teams?.find((t: any) => t.id === player?.teamId);
    const playerStats = stats?.filter((s: any) => s.playerId === parseInt(item.playerId));
    
    const latestStats = playerStats?.sort((a: any, b: any) => b.week - a.week)[0];
    const seasonTotal = playerStats?.reduce((sum: number, s: any) => sum + (s.fantasyPoints || 0), 0) || 0;
    
    return {
      ...item,
      player: player || { name: item.playerName, id: parseInt(item.playerId) },
      teamAbbr: team?.abbreviation || 'FA',
      teamName: team?.name || 'Free Agent',
      position: player?.position || 'N/A',
      overallAdp: adp?.overallAdp || 999,
      pprAdp: adp?.pprAdp || 999,
      trending: adp?.trending || 'steady',
      trendValue: adp?.trendValue || 0,
      lastWeekPoints: latestStats?.fantasyPoints || 0,
      seasonTotal: seasonTotal,
      aiPrediction: aiInsights?.players?.[item.playerId] || null
    };
  });

  // Sort watchlist based on selection
  const sortedWatchlist = enrichedWatchlist?.sort((a, b) => {
    switch(selectedSort) {
      case 'adp': return a.overallAdp - b.overallAdp;
      case 'points': return b.seasonTotal - a.seasonTotal;
      case 'recent': return b.lastWeekPoints - a.lastWeekPoints;
      case 'trending': return (b.trendValue || 0) - (a.trendValue || 0);
      default: return 0;
    }
  });

  const removeFromWatchlistMutation = useMutation({
    mutationFn: async (playerId: string) => {
      return await apiRequest('DELETE', `/api/watchlist/${playerId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/watchlist'] });
      toast({
        title: "Removed from Watchlist",
        description: "Player has been removed from your watchlist"
      });
    }
  });

  if (!user) {
    return (
      <div className="bg-oracle-dark text-oracle-light font-inter overflow-x-hidden min-h-screen">
        {/* <ParticleBackground /> Removed distracting animation */}
        <NavigationBar />
        
        <div className="pt-24 px-6">
          <div className="max-w-7xl mx-auto">
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-12 text-center">
                <Heart className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-semibold mb-2">Sign In Required</h3>
                <p className="text-yellow-400 mb-4">Please sign in to view your watchlist</p>
                <Button 
                  className="btn-premium"
                  onClick={() => window.location.href = '/auth'}
                >
                  Sign In
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Championship Watchlist & AI Insights
            </h1>
            <p className="text-xl text-yellow-400">
              Track players with AI-powered performance predictions
            </p>
          </div>

          {/* AI Watchlist Insights - Premium Feature */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && aiInsights && (
            <Card className="glass-premium border-oracle-primary/30 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-oracle-accent/20 to-transparent w-64 h-full" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">Watchlist AI Analysis</span>
                  <Badge className="bg-oracle-accent/20 text-oracle-accent ml-auto">
                    {user.subscriptionTier === 'gold' ? 'Live Analysis' : '5-Min Updates'}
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
                        <div className="text-sm text-yellow-400 mb-1">Best Performer</div>
                        <div className="text-lg font-semibold text-oracle-primary">
                          {aiInsights.bestPerformer || 'Analyzing...'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Injury Risk</div>
                        <div className="text-lg font-semibold text-red-400">
                          {aiInsights.injuryRisk || 'None'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Trade Alert</div>
                        <div className="text-lg font-semibold text-oracle-accent">
                          {aiInsights.tradeAlert || 'Monitoring'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Week Outlook</div>
                        <div className="text-lg font-semibold text-oracle-gold">
                          {aiInsights.weekOutlook || 'Favorable'}
                        </div>
                      </div>
                    </div>
                    {aiInsights.recommendations && (
                      <div className="p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                        <div className="text-sm font-semibold mb-2">AI Recommendations</div>
                        <p className="text-sm leading-relaxed">{aiInsights.recommendations}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Sort Options */}
          <Tabs value={selectedSort} onValueChange={setSelectedSort} className="mb-8">
            <TabsList className="glass-premium border-oracle-primary/30 p-1">
              <TabsTrigger value="adp">Sort by ADP</TabsTrigger>
              <TabsTrigger value="points">Season Points</TabsTrigger>
              <TabsTrigger value="recent">Recent Performance</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
            </TabsList>
          </Tabs>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin w-12 h-12 border-4 border-oracle-primary border-t-transparent rounded-full" />
            </div>
          ) : sortedWatchlist && sortedWatchlist.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedWatchlist.map((item: any) => (
                <Card key={item.id} className="glass-premium border-oracle-primary/30 hover-tilt">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-oracle-primary to-oracle-accent flex items-center justify-center">
                          <span className="font-bold text-white text-sm">{item.overallAdp.toFixed(0)}</span>
                        </div>
                        <div>
                          <div className="font-bold text-lg">{item.player.name}</div>
                          <div className="text-sm text-yellow-400">
                            {item.position} • {item.teamAbbr}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.trending === 'up' && <TrendingUp className="h-5 w-5 text-green-500" />}
                        {item.trending === 'down' && <TrendingDown className="h-5 w-5 text-red-500" />}
                        {item.trending === 'steady' && <Activity className="h-5 w-5 text-yellow-400" />}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-yellow-400">Overall ADP</div>
                        <div className="text-xl font-bold">{item.overallAdp.toFixed(1)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-yellow-400">PPR ADP</div>
                        <div className="text-xl font-bold text-oracle-primary">{item.pprAdp.toFixed(1)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-yellow-400">Last Week</div>
                        <div className="text-xl font-bold text-oracle-gold">
                          {item.lastWeekPoints.toFixed(1)} pts
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-yellow-400">Season Total</div>
                        <div className="text-xl font-bold">
                          {item.seasonTotal.toFixed(1)} pts
                        </div>
                      </div>
                    </div>
                    
                    {/* AI Prediction for Premium Users */}
                    {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && item.aiPrediction && (
                      <div className="mb-4 p-3 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                        <div className="flex items-center gap-1 text-xs text-oracle-accent mb-1">
                          <Brain className="h-3 w-3" />
                          AI Projection
                        </div>
                        <div className="text-sm">
                          <div className="flex justify-between mb-1">
                            <span className="text-yellow-400">Next Week:</span>
                            <span className="font-semibold">{item.aiPrediction.nextWeek || 'N/A'} pts</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-400">Confidence:</span>
                            <span className="font-semibold text-oracle-primary">{item.aiPrediction.confidence || 'High'}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {item.notes && (
                      <div className="mb-4 p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-xs text-yellow-400 mb-1">Your Notes</div>
                        <div className="text-sm">{item.notes}</div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between text-xs text-yellow-400 mb-4">
                      <span>Added {new Date(item.createdAt).toLocaleDateString()}</span>
                      {item.trendValue !== 0 && (
                        <span className={item.trendValue > 0 ? 'text-green-500' : 'text-red-500'}>
                          {item.trendValue > 0 ? '+' : ''}{item.trendValue.toFixed(1)} ADP
                        </span>
                      )}
                    </div>
                    
                    <Button 
                      className="w-full bg-oracle-red/20 hover:bg-oracle-red/30 border-oracle-red text-oracle-red"
                      onClick={() => removeFromWatchlistMutation.mutate(item.playerId)}
                      disabled={removeFromWatchlistMutation.isPending}
                    >
                      <Heart className="h-4 w-4 mr-2 fill-current" />
                      Remove from Watchlist
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-12 text-center">
                <Star className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-semibold mb-2">Your Watchlist is Empty</h3>
                <p className="text-yellow-400 mb-4">Start adding players to track their performance</p>
                <Button 
                  className="btn-premium"
                  onClick={() => window.location.href = '/players'}
                >
                  Browse Players
                </Button>
              </CardContent>
            </Card>
          )}

          {/* AI Chat for Premium Users */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
            <div className="mt-12">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Ask Oracle About Your Watchlist</span>
                    {user.subscriptionTier === 'gold' && (
                      <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                        Gold Priority
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AIChat />
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
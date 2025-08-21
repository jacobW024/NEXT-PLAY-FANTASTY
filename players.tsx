import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ParticleBackground } from "@/components/ParticleBackground";
import { NavigationBar } from "@/components/NavigationBar";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Star,
  Plus,
  Search,
  TrendingUp,
  TrendingDown,
  Activity,
  Trophy,
  Users,
  Heart,
  AlertCircle,
  CheckCircle,
  Brain,
  Shield,
  Target,
  ChartBar,
  Clock,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Info,
  MessageSquare,
  Zap
} from "lucide-react";
import type { Watchlist, NFLPlayer, ADP, Team } from "@shared/schema";

export default function Players() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTeam, setSelectedTeam] = useState("all");

  // Fetch comprehensive NFL data
  const { data: players, isLoading: playersLoading } = useQuery<NFLPlayer[]>({
    queryKey: ['/api/nfl/players', activeTab === "all" ? undefined : activeTab],
  });

  const { data: adpData, isLoading: adpLoading } = useQuery<ADP[]>({
    queryKey: ['/api/nfl/adp'],
  });

  const { data: teams } = useQuery<Team[]>({
    queryKey: ['/api/nfl/teams'],
  });

  const { data: watchlist, isLoading: watchlistLoading } = useQuery<Watchlist[]>({
    queryKey: ['/api/watchlist'],
    enabled: !!user
  });

  // Map ADP data to players and add team info
  const playersWithAdp = players?.map(player => {
    const adp = adpData?.find(a => a.playerId === player.id);
    const team = teams?.find(t => t.id === player.teamId);
    return {
      ...player,
      teamAbbr: team?.abbreviation || 'FA',
      teamName: team?.name || 'Free Agent',
      overallAdp: adp?.overallAdp || 999,
      pprAdp: adp?.pprAdp || 999,
      dynastyAdp: adp?.dynastyAdp || 999,
      bestBallAdp: adp?.bestBallAdp || 999,
      trending: adp?.trending || 'steady'
    };
  });

  // Filter and sort players
  const filteredPlayers = playersWithAdp?.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.teamAbbr.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTeam = selectedTeam === "all" || player.teamAbbr === selectedTeam;
    const matchesPosition = activeTab === "all" || player.position === activeTab;
    return matchesSearch && matchesTeam && matchesPosition;
  }).sort((a, b) => a.overallAdp - b.overallAdp);

  const addToWatchlistMutation = useMutation({
    mutationFn: async (player: any) => {
      return await apiRequest('POST', '/api/watchlist', {
        playerId: player.id.toString(),
        playerName: player.name
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/watchlist'] });
      toast({
        title: "Added to Watchlist",
        description: "Player has been added to your watchlist"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add player to watchlist",
        variant: "destructive"
      });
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



  const isInWatchlist = (playerId: string) => {
    return watchlist?.some(w => w.playerId === playerId);
  };

  const getInjuryIcon = (status?: string | null) => {
    switch(status) {
      case 'healthy': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'questionable': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'doubtful': return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'out': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Championship Players
            </h1>
            <p className="text-xl text-yellow-400 font-bold">
              Track, analyze, and dominate with championship players
            </p>
          </div>

          {/* Search Bar */}
          <Card className="glass-premium border-oracle-primary/30 mb-8">
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-yellow-400" />
                <Input
                  placeholder="Search players by name or team..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 text-lg bg-oracle-dark/50 border-oracle-primary/30"
                />
              </div>
            </CardContent>
          </Card>

          {/* Position Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="glass-premium border-oracle-primary/30 p-1">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="QB">QB</TabsTrigger>
              <TabsTrigger value="RB">RB</TabsTrigger>
              <TabsTrigger value="WR">WR</TabsTrigger>
              <TabsTrigger value="TE">TE</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredPlayers?.map((player) => (
                  <Card key={player.id} className="glass-premium border-oracle-primary/30 hover-tilt">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-oracle-primary to-oracle-accent flex items-center justify-center">
                            <span className="font-bold text-white text-sm">{player.overallAdp.toFixed(1)}</span>
                          </div>
                          <div>
                            <div className="font-bold text-lg">{player.name}</div>
                            <div className="text-sm text-yellow-400">
                              {player.position || 'N/A'} • {player.teamAbbr}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getInjuryIcon(player.status)}
                          {player.trending === 'up' && <TrendingUp className="h-5 w-5 text-blue-500" />}
                          {player.trending === 'down' && <TrendingDown className="h-5 w-5 text-red-500" />}
                          {player.trending === 'steady' && <Activity className="h-5 w-5 text-yellow-400" />}
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-yellow-400">Overall ADP</div>
                          <div className="text-xl font-bold">{player.overallAdp.toFixed(1)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-yellow-400">PPR ADP</div>
                          <div className="text-xl font-bold text-oracle-primary">{player.pprAdp.toFixed(1)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-yellow-400">Dynasty ADP</div>
                          <div className="text-xl font-bold text-oracle-gold">{player.dynastyAdp.toFixed(1)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-yellow-400">Best Ball</div>
                          <div className="text-xl font-bold">{player.bestBallAdp.toFixed(1)}</div>
                        </div>
                      </div>
                      
                      <div className="mb-4 p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-xs text-yellow-400 mb-1">Team</div>
                        <div className="text-sm font-semibold">{player.teamName}</div>
                      </div>
                      
                      {isInWatchlist(player.id.toString()) ? (
                        <Button 
                          className="w-full bg-oracle-red/20 hover:bg-oracle-red/30 border-oracle-red text-oracle-red"
                          onClick={() => removeFromWatchlistMutation.mutate(player.id.toString())}
                          disabled={removeFromWatchlistMutation.isPending}
                        >
                          <Heart className="h-4 w-4 mr-2 fill-current" />
                          Remove from Watchlist
                        </Button>
                      ) : (
                        <Button 
                          className="w-full btn-premium"
                          onClick={() => addToWatchlistMutation.mutate(player)}
                          disabled={addToWatchlistMutation.isPending}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add to Watchlist
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {filteredPlayers && filteredPlayers.length === 0 && (
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-12 text-center">
                <Users className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-semibold mb-2">No Players Found</h3>
                <p className="text-yellow-400">Try adjusting your search or filters</p>
              </CardContent>
            </Card>
          )}

          {/* Comprehensive AI Player Analysis Dashboard */}
          <div className="mt-12 space-y-8">
            {/* AI-Powered Player Insights */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI Player Analytics & Predictions</span>
                  <Badge className="ml-auto bg-gradient-to-r from-oracle-accent to-oracle-primary text-white">
                    Machine Learning Insights
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <ArrowUp className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Rising Stars</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">24</div>
                    <div className="text-xs text-yellow-400">ADP improving rapidly</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• Puka Nacua (WR)</div>
                      <div className="text-xs">• Tank Dell (WR)</div>
                      <div className="text-xs">• Kyren Williams (RB)</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <ArrowDown className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-semibold">Falling Value</span>
                    </div>
                    <div className="text-3xl font-bold text-red-500 mb-1">18</div>
                    <div className="text-xs text-yellow-400">ADP declining</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• Jonathan Taylor (RB)</div>
                      <div className="text-xs">• Calvin Ridley (WR)</div>
                      <div className="text-xs">• Dalvin Cook (RB)</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-semibold">Safe Floors</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-500 mb-1">31</div>
                    <div className="text-xs text-yellow-400">Consistent performers</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• CMC (RB) - 18.5 floor</div>
                      <div className="text-xs">• Tyreek (WR) - 16.2 floor</div>
                      <div className="text-xs">• Kelce (TE) - 12.8 floor</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-oracle-gold" />
                      <span className="text-sm font-semibold">Breakout Candidates</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-gold mb-1">15</div>
                    <div className="text-xs text-yellow-400">High upside targets</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• Jordan Addison (WR)</div>
                      <div className="text-xs">• Sam LaPorta (TE)</div>
                      <div className="text-xs">• Bijan Robinson (RB)</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Position-Specific Value Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-oracle-gold" />
                    <span className="font-bold">ADP Value Opportunities</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-green-400">Best Values (Round 1-3)</span>
                      <Badge className="bg-green-500/20 text-green-400">5 Players</Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>CeeDee Lamb (WR)</span>
                        <span className="text-green-400">+3.2 vs ECR</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Breece Hall (RB)</span>
                        <span className="text-green-400">+2.8 vs ECR</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-oracle-gold/10 rounded-lg border border-oracle-gold/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-oracle-gold">Mid-Round Steals (4-8)</span>
                      <Badge className="bg-oracle-gold/20 text-oracle-gold">8 Players</Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>DJ Moore (WR)</span>
                        <span className="text-oracle-gold">Round 5 value</span>
                      </div>
                      <div className="flex justify-between">
                        <span>James Cook (RB)</span>
                        <span className="text-oracle-gold">Round 6 value</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-purple-400">Late-Round Targets (9+)</span>
                      <Badge className="bg-purple-500/20 text-purple-400">12 Players</Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Rashee Rice (WR)</span>
                        <span className="text-purple-400">Round 10 gem</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Trey McBride (TE)</span>
                        <span className="text-purple-400">Round 11 upside</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChartBar className="h-5 w-5 text-oracle-primary" />
                    <span className="font-bold">Injury Risk Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-red-400">High Risk Players</span>
                      <Badge className="bg-red-500/20 text-red-400">Avoid</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span>Cooper Kupp (WR)</span>
                          <span className="text-xs text-red-400">85% injury risk</span>
                        </div>
                        <div className="h-1 bg-oracle-dark rounded-full overflow-hidden">
                          <div className="h-full bg-red-500" style={{width: '85%'}}></div>
                        </div>
                      </div>
                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span>Saquon Barkley (RB)</span>
                          <span className="text-xs text-red-400">72% injury risk</span>
                        </div>
                        <div className="h-1 bg-oracle-dark rounded-full overflow-hidden">
                          <div className="h-full bg-red-500" style={{width: '72%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-yellow-400">Moderate Risk</span>
                      <Badge className="bg-yellow-500/20 text-yellow-400">Monitor</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span>Davante Adams (WR)</span>
                          <span className="text-xs text-yellow-400">48% injury risk</span>
                        </div>
                        <div className="h-1 bg-oracle-dark rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-500" style={{width: '48%'}}></div>
                        </div>
                      </div>
                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span>Mark Andrews (TE)</span>
                          <span className="text-xs text-yellow-400">42% injury risk</span>
                        </div>
                        <div className="h-1 bg-oracle-dark rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-500" style={{width: '42%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-green-400">Iron Men</span>
                      <Badge className="bg-green-500/20 text-green-400">Target</Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Justin Jefferson (WR)</span>
                        <span className="text-green-400">12% risk</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Travis Etienne (RB)</span>
                        <span className="text-green-400">18% risk</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Advanced Metrics & Comparisons */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-oracle-gold" />
                  <span className="font-bold">Elite Player Comparisons & Projections</span>
                  {user?.subscriptionTier === 'gold' && (
                    <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                      Gold Exclusive Data
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Top QBs */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Elite QBs</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">Top 5</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">J. Allen</span>
                          <span className="text-xs text-oracle-accent">380 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 2.3</span>
                          <span className="text-xs text-green-400">↑ Hot</span>
                        </div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">J. Hurts</span>
                          <span className="text-xs text-oracle-accent">365 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 3.1</span>
                          <span className="text-xs text-yellow-400">→ Steady</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top RBs */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Elite RBs</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">Top 5</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">C. McCaffrey</span>
                          <span className="text-xs text-oracle-accent">320 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 1.1</span>
                          <span className="text-xs text-green-400">↑ #1</span>
                        </div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">B. Hall</span>
                          <span className="text-xs text-oracle-accent">285 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 1.5</span>
                          <span className="text-xs text-green-400">↑ Rising</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top WRs */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Elite WRs</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">Top 5</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">T. Hill</span>
                          <span className="text-xs text-oracle-accent">305 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 1.3</span>
                          <span className="text-xs text-green-400">↑ Elite</span>
                        </div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">C. Lamb</span>
                          <span className="text-xs text-oracle-accent">290 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 1.4</span>
                          <span className="text-xs text-green-400">↑ Hot</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top TEs */}
                  <div className="p-4 bg-gradient-to-br from-oracle-dark/70 to-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-oracle-primary">Elite TEs</span>
                      <Badge className="bg-oracle-primary/20 text-oracle-primary text-xs">Top 5</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">T. Kelce</span>
                          <span className="text-xs text-oracle-accent">240 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 2.1</span>
                          <span className="text-xs text-yellow-400">→ Aging</span>
                        </div>
                      </div>
                      <div className="p-2 bg-oracle-dark/50 rounded">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold">S. LaPorta</span>
                          <span className="text-xs text-oracle-accent">195 pts</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-yellow-400">ADP: 4.8</span>
                          <span className="text-xs text-green-400">↑ Breakout</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Premium AI Assistant */}
            {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Ask Oracle AI About Players</span>
                    {user.subscriptionTier === 'gold' && (
                      <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                        Gold Priority Support
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                    <div className="text-sm font-semibold mb-2">Example Player Questions:</div>
                    <ul className="text-sm text-yellow-400 space-y-1">
                      <li>• "Is Player X worth their ADP?"</li>
                      <li>• "Who are the best RB handcuffs to draft?"</li>
                      <li>• "Which rookies have the most upside?"</li>
                      <li>• "Compare Player A vs Player B for my team"</li>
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
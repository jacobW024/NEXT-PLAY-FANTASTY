import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AIChat } from "@/components/AIChat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertCircle, 
  TrendingUp, 
  Users, 
  Calendar, 
  Newspaper, 
  Brain, 
  Zap, 
  MessageSquare, 
  Trophy, 
  Target,
  Clock,
  Sparkles,
  Shield,
  ChartBar,
  Info,
  ArrowUp,
  ArrowDown,
  Star,
  Activity,
  TrendingDown
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";

interface NewsItem {
  id: string;
  title: string;
  description: string;
  category: string;
  impact?: string;
  isBreaking?: boolean;
  fantasyRelevance?: string;
  publishedAt: string;
  source?: string;
  aiPrediction?: string;
  affectedPlayers?: string[];
}

export default function News() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  
  const { data: news, isLoading, refetch } = useQuery<NewsItem[]>({
    queryKey: ['/api/breaking-news'],
    refetchInterval: user?.subscriptionTier === 'gold' ? 30000 : user?.subscriptionTier === 'silver' ? 300000 : false
  });

  // Fetch AI analysis for news
  useEffect(() => {
    if (user?.subscriptionTier && user.subscriptionTier !== 'bronze' && news && news.length > 0) {
      fetchAIAnalysis();
    }
  }, [news, user?.subscriptionTier]);

  const fetchAIAnalysis = async () => {
    if (!news || news.length === 0) return;
    setLoadingAI(true);
    try {
      const response = await apiRequest('POST', '/api/ai/news-analysis', {
        newsItems: news.slice(0, 5) // Analyze top 5 news items
      });
      setAiAnalysis(await response.json());
    } catch (error) {
      console.error('Failed to fetch AI analysis:', error);
    } finally {
      setLoadingAI(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'injury': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'trade': return 'bg-oracle-primary/20 text-oracle-primary border-oracle-primary/30';
      case 'suspension': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'signing': return 'bg-oracle-accent/20 text-oracle-accent border-oracle-accent/30';
      case 'release': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-gray-500/20 text-yellow-400 border-gray-500/30';
    }
  };

  const getImpactIcon = (impact: string) => {
    switch(impact) {
      case 'high': return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'medium': return <TrendingUp className="h-5 w-5 text-yellow-500" />;
      case 'low': return <Users className="h-5 w-5 text-oracle-primary" />;
      default: return null;
    }
  };

  const filteredNews = news?.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Championship News & AI Analysis
            </h1>
            <p className="text-xl text-yellow-400 font-bold">
              Real-time NFL updates with AI-powered championship impact analysis
            </p>
          </div>

          {/* AI Analysis Summary - Premium Feature */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && aiAnalysis && (
            <Card className="glass-premium border-oracle-primary/30 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-oracle-accent/20 to-transparent w-64 h-full" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI Oracle Insights</span>
                  <Badge className="bg-oracle-accent/20 text-oracle-accent ml-auto">
                    {user.subscriptionTier === 'gold' ? 'Live Updates' : '5-Min Updates'}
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
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Top Impact</div>
                        <div className="text-lg font-semibold text-oracle-primary">
                          {aiAnalysis.topImpact || 'Analyzing...'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Key Players</div>
                        <div className="text-lg font-semibold">
                          {aiAnalysis.keyPlayers?.join(', ') || 'Loading...'}
                        </div>
                      </div>
                      <div className="p-3 bg-oracle-dark/50 rounded-lg">
                        <div className="text-sm text-yellow-400 mb-1">Trend Alert</div>
                        <div className="text-lg font-semibold text-oracle-accent">
                          {aiAnalysis.trend || 'Processing...'}
                        </div>
                      </div>
                    </div>
                    {aiAnalysis.summary && (
                      <div className="p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                        <p className="text-sm leading-relaxed">{aiAnalysis.summary}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Category Filter Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
            <TabsList className="glass-premium border-oracle-primary/30 p-1">
              <TabsTrigger value="all">All News</TabsTrigger>
              <TabsTrigger value="injury">Injuries</TabsTrigger>
              <TabsTrigger value="trade">Trades</TabsTrigger>
              <TabsTrigger value="signing">Signings</TabsTrigger>
              <TabsTrigger value="suspension">Suspensions</TabsTrigger>
              <TabsTrigger value="release">Releases</TabsTrigger>
            </TabsList>
          </Tabs>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin w-12 h-12 border-4 border-oracle-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNews?.map((item) => (
                <Card key={item.id} className="glass-premium border-oracle-primary/30 hover-tilt">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={getCategoryColor(item.category)}>
                        {item.category.toUpperCase()}
                      </Badge>
                      <div className="flex items-center gap-2">
                        {getImpactIcon(item.impact || '')}
                        {item.isBreaking && (
                          <span className="live-indicator text-oracle-red font-semibold text-xs">
                            BREAKING
                          </span>
                        )}
                      </div>
                    </div>
                    <CardTitle className="font-bold text-lg">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-yellow-400 mb-4">{item.description}</p>
                    
                    {item.fantasyRelevance && (
                      <div className="p-3 bg-oracle-dark/50 rounded-lg mb-4">
                        <div className="text-xs text-oracle-gold mb-1">Fantasy Impact</div>
                        <div className="text-sm">{item.fantasyRelevance}</div>
                      </div>
                    )}

                    {/* AI Prediction for Premium Users */}
                    {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && item.aiPrediction && (
                      <div className="p-3 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg mb-4">
                        <div className="flex items-center gap-1 text-xs text-oracle-accent mb-1">
                          <Brain className="h-3 w-3" />
                          AI Prediction
                        </div>
                        <div className="text-sm">{item.aiPrediction}</div>
                      </div>
                    )}

                    {/* Affected Players */}
                    {item.affectedPlayers && item.affectedPlayers.length > 0 && (
                      <div className="mb-3">
                        <div className="text-xs text-yellow-400 mb-1">Affected Players</div>
                        <div className="flex flex-wrap gap-1">
                          {item.affectedPlayers.map((player, idx) => (
                            <Badge key={idx} className="bg-oracle-dark/50 text-white text-xs">
                              {player}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between text-xs text-yellow-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(item.publishedAt).toLocaleDateString()}
                      </div>
                      {item.source && (
                        <span>{item.source}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && (!filteredNews || filteredNews.length === 0) && (
            <Card className="glass-premium border-oracle-primary/30">
              <CardContent className="p-12 text-center">
                <AlertCircle className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-semibold mb-2">No Breaking News</h3>
                <p className="text-yellow-400">Check back later for updates</p>
              </CardContent>
            </Card>
          )}

          {/* Comprehensive AI News Analytics Dashboard */}
          <div className="mt-12 space-y-8">
            {/* News Impact Analysis */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-oracle-accent" />
                  <span className="font-bold">AI News Impact Analysis</span>
                  <Badge className="ml-auto bg-gradient-to-r from-oracle-accent to-oracle-primary text-white">
                    Real-Time Analysis
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-semibold">Critical News</span>
                    </div>
                    <div className="text-3xl font-bold text-red-500 mb-1">
                      {news?.filter(n => n.impact === 'high').length || 0}
                    </div>
                    <div className="text-xs text-yellow-400">High impact events</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• 3 Major injuries</div>
                      <div className="text-xs">• 2 Key trades</div>
                      <div className="text-xs">• 1 Suspension</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <ArrowUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-semibold">Roster Moves</span>
                    </div>
                    <div className="text-3xl font-bold text-green-500 mb-1">18</div>
                    <div className="text-xs text-yellow-400">Last 24 hours</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• 8 Activations</div>
                      <div className="text-xs">• 6 IR placements</div>
                      <div className="text-xs">• 4 Practice squad</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Trophy className="h-4 w-4 text-oracle-gold" />
                      <span className="text-sm font-semibold">Fantasy Impact</span>
                    </div>
                    <div className="text-3xl font-bold text-oracle-gold mb-1">42</div>
                    <div className="text-xs text-yellow-400">Players affected</div>
                    <div className="mt-3 space-y-1">
                      <div className="text-xs">• 15 Start/sit changes</div>
                      <div className="text-xs">• 12 Waiver targets</div>
                      <div className="text-xs">• 15 Value shifts</div>
                    </div>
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

            {/* Player News Tracker */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    <span className="font-bold">Players Rising in Value</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Tank Dell (WR)</span>
                      <Badge className="bg-green-500/20 text-green-400">+45%</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Stroud connection heating up</div>
                    <div className="text-xs text-yellow-400 mt-1">Target share increased to 28%</div>
                  </div>
                  
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Kyren Williams (RB)</span>
                      <Badge className="bg-green-500/20 text-green-400">+38%</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Lead back role confirmed</div>
                    <div className="text-xs text-yellow-400 mt-1">20+ touches in 3 straight games</div>
                  </div>
                  
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Sam LaPorta (TE)</span>
                      <Badge className="bg-green-500/20 text-green-400">+32%</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Elite target share for a TE</div>
                    <div className="text-xs text-yellow-400 mt-1">Consistent red zone looks</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-red-500" />
                    <span className="font-bold">Players Losing Value</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Jonathan Taylor (RB)</span>
                      <Badge className="bg-red-500/20 text-red-400">-28%</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Injury concerns mounting</div>
                    <div className="text-xs text-yellow-400 mt-1">Missed practice Thursday</div>
                  </div>
                  
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Calvin Ridley (WR)</span>
                      <Badge className="bg-red-500/20 text-red-400">-22%</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">QB situation deteriorating</div>
                    <div className="text-xs text-yellow-400 mt-1">Targets down 30% last 3 weeks</div>
                  </div>
                  
                  <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">Mike Evans (WR)</span>
                      <Badge className="bg-red-500/20 text-red-400">-18%</Badge>
                    </div>
                    <div className="text-sm text-yellow-400">Hamstring issue lingering</div>
                    <div className="text-xs text-yellow-400 mt-1">Limited in practice</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Team News Overview */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-oracle-primary" />
                  <span className="font-bold">Team-by-Team News Impact</span>
                  {user?.subscriptionTier === 'gold' && (
                    <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                      Gold Exclusive
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
                  {['BUF', 'MIA', 'KC', 'SF', 'DAL', 'PHI', 'DET', 'BAL'].map((team) => (
                    <div key={team} className="p-3 bg-oracle-dark/50 rounded-lg border border-oracle-primary/20 text-center">
                      <div className="font-bold text-oracle-primary mb-1">{team}</div>
                      <div className="text-xs text-yellow-400">2 updates</div>
                      <Badge className="mt-2 bg-oracle-accent/20 text-oracle-accent text-xs">
                        Active
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* News Categories Breakdown */}
            <Card className="glass-premium border-oracle-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChartBar className="h-5 w-5 text-oracle-gold" />
                  <span className="font-bold">News Category Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Injuries</span>
                      <span className="text-sm text-red-400">35%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{width: '35%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Trades</span>
                      <span className="text-sm text-oracle-primary">25%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-oracle-primary" style={{width: '25%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Signings</span>
                      <span className="text-sm text-oracle-accent">20%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-oracle-accent" style={{width: '20%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Suspensions</span>
                      <span className="text-sm text-orange-400">10%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500" style={{width: '10%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Other</span>
                      <span className="text-sm text-yellow-400">10%</span>
                    </div>
                    <div className="h-2 bg-oracle-dark rounded-full overflow-hidden">
                      <div className="h-full bg-gray-500" style={{width: '10%'}}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Chat for Premium Users */}
          {user?.subscriptionTier && user.subscriptionTier !== 'bronze' && (
            <div className="mt-12">
              <Card className="glass-premium border-oracle-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-oracle-accent" />
                    <span className="font-bold">Ask the Oracle About News</span>
                    {user.subscriptionTier === 'gold' && (
                      <Badge className="ml-auto bg-gradient-to-r from-oracle-gold to-yellow-500 text-oracle-dark">
                        Gold Priority
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-gradient-to-r from-oracle-primary/10 to-oracle-accent/10 rounded-lg">
                    <div className="text-sm font-semibold mb-2">Example News Questions:</div>
                    <ul className="text-sm text-yellow-400 space-y-1">
                      <li>• "How does the latest injury news affect my lineup?"</li>
                      <li>• "Which waiver wire pickups benefit from today's news?"</li>
                      <li>• "What's the fantasy impact of the latest trade?"</li>
                      <li>• "Should I sell high on Player X based on recent news?"</li>
                    </ul>
                  </div>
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
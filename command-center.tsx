import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  AlertCircle, 
  Bell, 
  Clock, 
  Heart, 
  Activity, 
  TrendingUp, 
  TrendingDown,
  Zap,
  Trophy,
  Users,
  MessageSquare,
  RefreshCw,
  Play,
  Timer
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface GameUpdate {
  id: string;
  type: "injury" | "touchdown" | "big-play" | "benched" | "ejected";
  player: string;
  team: string;
  impact: "high" | "medium" | "low";
  message: string;
  timestamp: string;
  fantasyImpact?: string;
}

interface LineupAlert {
  id: string;
  player: string;
  status: "questionable" | "out" | "active" | "boom";
  recommendation: string;
  alternates: string[];
}

export default function CommandCenter() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeGames, setActiveGames] = useState(12);
  const [liveUpdates, setLiveUpdates] = useState<GameUpdate[]>([]);
  const [lineupAlerts, setLineupAlerts] = useState<LineupAlert[]>([]);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Simulate live updates
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      const newUpdate: GameUpdate = {
        id: Date.now().toString(),
        type: ["injury", "touchdown", "big-play", "benched"][Math.floor(Math.random() * 4)] as any,
        player: ["Patrick Mahomes", "Tyreek Hill", "Christian McCaffrey", "Justin Jefferson"][Math.floor(Math.random() * 4)],
        team: ["KC", "MIA", "SF", "MIN"][Math.floor(Math.random() * 4)],
        impact: ["high", "medium", "low"][Math.floor(Math.random() * 3)] as any,
        message: "Touchdown! 45-yard reception",
        timestamp: new Date().toLocaleTimeString(),
        fantasyImpact: "+6.5 points"
      };
      
      setLiveUpdates(prev => [newUpdate, ...prev].slice(0, 20));
      
      if (notificationsEnabled && newUpdate.impact === "high") {
        toast({
          title: `⚡ ${newUpdate.player}`,
          description: newUpdate.message,
        });
      }
    }, refreshInterval * 1000);
    
    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, notificationsEnabled, toast]);

  // Initialize with mock data
  useEffect(() => {
    setLineupAlerts([
      {
        id: "1",
        player: "Davante Adams",
        status: "questionable",
        recommendation: "Bench - limited practice all week",
        alternates: ["Chris Godwin", "Mike Evans", "DeAndre Hopkins"]
      },
      {
        id: "2",
        player: "Austin Ekeler",
        status: "out",
        recommendation: "URGENT: Replace immediately",
        alternates: ["Joshua Kelley", "Gus Edwards", "Zamir White"]
      },
      {
        id: "3",
        player: "CeeDee Lamb",
        status: "boom",
        recommendation: "START! Projected 25+ points",
        alternates: []
      }
    ]);
    
    setLiveUpdates([
      {
        id: "1",
        type: "touchdown",
        player: "Tyreek Hill",
        team: "MIA",
        impact: "high",
        message: "75-yard TD reception! 🔥",
        timestamp: "1:15 PM",
        fantasyImpact: "+13.5 points"
      },
      {
        id: "2",
        type: "injury",
        player: "Nick Chubb",
        team: "CLE",
        impact: "high",
        message: "Knee injury - questionable to return",
        timestamp: "1:12 PM",
        fantasyImpact: "Monitor closely"
      }
    ]);
  }, []);

  const getImpactColor = (impact: string) => {
    switch(impact) {
      case "high": return "bg-red-500/20 text-red-400 border-red-500/50";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "low": return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "out": return "bg-red-500/20 text-red-400";
      case "questionable": return "bg-yellow-500/20 text-yellow-400";
      case "active": return "bg-green-500/20 text-green-400";
      case "boom": return "bg-purple-500/20 text-purple-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h1 className="font-bold font-bold text-4xl md:text-6xl mb-2 text-white">
                  Sunday <span className="text-yellow-400">Command Center</span>
                </h1>
                <p className="text-xl text-gray-300">
                  Real-time game tracking, injury alerts, and instant lineup pivots
                </p>
              </div>
              
              {/* Live Status */}
              <div className="flex items-center gap-4">
                <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                  <Activity className="h-4 w-4 mr-2 animate-pulse" />
                  {activeGames} Games Live
                </Badge>
                <Button
                  onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                  variant={notificationsEnabled ? "default" : "outline"}
                  className="border-yellow-500/50"
                >
                  <Bell className={`h-4 w-4 mr-2 ${notificationsEnabled ? 'animate-pulse' : ''}`} />
                  {notificationsEnabled ? "Alerts On" : "Alerts Off"}
                </Button>
              </div>
            </div>

            {/* Control Bar */}
            <Card className="glass-premium border-yellow-500/30">
              <CardContent className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={() => setAutoRefresh(!autoRefresh)}
                      variant={autoRefresh ? "default" : "outline"}
                      size="sm"
                      className={autoRefresh ? "bg-green-600 hover:bg-green-700" : ""}
                    >
                      <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
                      {autoRefresh ? "Auto-Refresh On" : "Auto-Refresh Off"}
                    </Button>
                    
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <select
                        value={refreshInterval}
                        onChange={(e) => setRefreshInterval(Number(e.target.value))}
                        className="bg-gray-900/50 border border-gray-700 rounded px-2 py-1 text-sm"
                      >
                        <option value={15}>15 seconds</option>
                        <option value={30}>30 seconds</option>
                        <option value={60}>1 minute</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Timer className="h-4 w-4" />
                    Last update: {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Critical Alerts */}
          {lineupAlerts.length > 0 && (
            <Alert className="mb-6 border-red-500/50 bg-red-900/20">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <AlertDescription className="text-lg">
                <strong className="text-red-400">URGENT:</strong> You have {lineupAlerts.filter(a => a.status === 'out').length} players OUT and {lineupAlerts.filter(a => a.status === 'questionable').length} QUESTIONABLE. Review immediately!
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Lineup Alerts */}
            <div className="lg:col-span-1">
              <Card className="glass-premium border-red-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-red-400" />
                      Lineup Alerts
                    </span>
                    <Badge variant="destructive">{lineupAlerts.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {lineupAlerts.map((alert) => (
                    <div key={alert.id} className="p-3 bg-gray-900/50 rounded-lg border border-gray-800">
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-semibold">{alert.player}</span>
                        <Badge className={getStatusColor(alert.status)}>
                          {alert.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{alert.recommendation}</p>
                      {alert.alternates.length > 0 && (
                        <div className="text-xs">
                          <p className="text-gray-500 mb-1">Pivot to:</p>
                          <div className="flex flex-wrap gap-1">
                            {alert.alternates.map((alt) => (
                              <Badge key={alt} variant="outline" className="text-xs">
                                {alt}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="glass-premium border-yellow-500/30 mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-400" />
                    Your Team Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Current Points</span>
                      <span className="text-2xl font-bold text-green-400">87.5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Projected</span>
                      <span className="text-xl font-bold">124.3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">vs Opponent</span>
                      <span className="text-xl font-bold text-yellow-400">+12.4</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden mt-3">
                      <div className="h-full bg-gradient-to-r from-green-500 to-yellow-500" style={{ width: '70%' }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Live Feed */}
            <div className="lg:col-span-2">
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-400" />
                      Live Game Feed
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-sm text-gray-400">LIVE</span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    {liveUpdates.map((update) => (
                      <motion.div
                        key={update.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`p-4 rounded-lg border ${getImpactColor(update.impact)}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {update.type === "touchdown" && <Trophy className="h-5 w-5 text-yellow-400" />}
                            {update.type === "injury" && <Heart className="h-5 w-5 text-red-400" />}
                            {update.type === "big-play" && <TrendingUp className="h-5 w-5 text-green-400" />}
                            {update.type === "benched" && <TrendingDown className="h-5 w-5 text-orange-400" />}
                            <span className="font-bold">{update.player}</span>
                            <Badge variant="outline" className="text-xs">{update.team}</Badge>
                          </div>
                          <span className="text-xs text-gray-500">{update.timestamp}</span>
                        </div>
                        <p className="text-sm mb-1">{update.message}</p>
                        {update.fantasyImpact && (
                          <p className="text-xs text-gray-400">Fantasy Impact: {update.fantasyImpact}</p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Game Scores Grid */}
          <Card className="glass-premium border-yellow-500/30 mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-yellow-400" />
                Live Game Scores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-sm">
                        <p className="font-semibold">KC</p>
                        <p className="text-2xl font-bold">24</p>
                      </div>
                      <Badge className="bg-green-500/20 text-green-400 text-xs">Q3 8:42</Badge>
                      <div className="text-sm text-right">
                        <p className="font-semibold">BUF</p>
                        <p className="text-2xl font-bold">21</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 text-center">
                      Mahomes: 287 yds, 2 TD | Allen: 265 yds, 1 TD
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Premium CTA */}
          {(!user || user.subscriptionTier !== 'gold') && (
            <Card className="glass-premium border-yellow-500/50 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 mt-8">
              <CardContent className="p-8 text-center">
                <Zap className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Unlock Full Command Center</h3>
                <p className="text-gray-300 mb-6">
                  Gold members get 15-second updates, push notifications, and AI-powered instant pivots
                </p>
                <Button
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                  data-testid="button-upgrade-command"
                >
                  Upgrade to Gold - Never Miss a Play
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
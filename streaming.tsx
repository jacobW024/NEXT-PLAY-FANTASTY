import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { NavigationBar } from "@/components/NavigationBar";
import { Footer } from "@/components/Footer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Tv, 
  Radio, 
  Youtube, 
  Twitch,
  Trophy,
  Clock,
  Users,
  Activity,
  AlertCircle,
  Zap,
  Crown,
  Star,
  MessageSquare,
  ChevronRight,
  ExternalLink,
  Wifi
} from "lucide-react";

// Popular fantasy football YouTube channels
const YOUTUBE_CHANNELS = [
  { 
    id: "FantasyFootballers",
    name: "The Fantasy Footballers", 
    channelId: "UC7MdPes02lXq1cdhRNHH-BQ",
    description: "Award-winning fantasy football advice",
    subscribers: "825K",
    live: true
  },
  { 
    id: "ESPN",
    name: "ESPN Fantasy Sports", 
    channelId: "UCiWLfSweyRNmLpgEHekhoAg",
    description: "Official ESPN fantasy analysis",
    subscribers: "12.8M",
    live: false
  },
  { 
    id: "NFLFantasy",
    name: "NFL Fantasy Football", 
    channelId: "UCgUQG9L-PBGmL8M8ZLHz82w",
    description: "Official NFL fantasy channel",
    subscribers: "547K",
    live: true
  }
];

// Twitch streamers for fantasy sports
const TWITCH_STREAMERS = [
  {
    id: "fantasypros",
    name: "FantasyPros",
    channelName: "fantasypros",
    description: "Live fantasy football advice",
    viewers: "2.3K",
    live: true
  },
  {
    id: "thescore",
    name: "theScore esports",
    channelName: "thescoreesports",
    description: "Sports betting and fantasy",
    viewers: "892",
    live: false
  }
];

// Official streaming services
const STREAMING_SERVICES = [
  {
    name: "NFL Game Pass",
    icon: "🏈",
    description: "Watch every NFL game live and on-demand",
    price: "$99/season",
    link: "https://www.nfl.com/game-pass",
    features: ["All games live", "RedZone", "NFL Network", "Replays"]
  },
  {
    name: "YouTube TV",
    icon: "📺",
    description: "NFL Network, RedZone, and local games",
    price: "$72.99/mo",
    link: "https://tv.youtube.com",
    features: ["CBS", "FOX", "NBC", "ESPN", "NFL Network"]
  },
  {
    name: "ESPN+",
    icon: "⚡",
    description: "Monday Night Football with Manning Cast",
    price: "$10.99/mo",
    link: "https://plus.espn.com",
    features: ["MNF", "Fantasy analysis", "30 for 30", "Exclusive content"]
  },
  {
    name: "Amazon Prime Video",
    icon: "🎬",
    description: "Thursday Night Football exclusive",
    price: "$14.99/mo",
    link: "https://www.amazon.com/prime",
    features: ["TNF exclusive", "All-22 footage", "Next Gen Stats"]
  }
];

// Live game tracker data
const LIVE_GAMES = [
  {
    id: 1,
    home: { team: "BUF", score: 31, logo: "🦬" },
    away: { team: "MIA", score: 21, logo: "🐬" },
    quarter: "4th",
    time: "2:47",
    possession: "BUF",
    redzone: true,
    channel: "CBS"
  },
  {
    id: 2,
    home: { team: "PHI", score: 28, logo: "🦅" },
    away: { team: "DAL", score: 24, logo: "⭐" },
    quarter: "3rd",
    time: "8:15",
    possession: "DAL",
    redzone: false,
    channel: "FOX"
  }
];

export default function Streaming() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeStream, setActiveStream] = useState<string | null>(null);
  const [selectedGame, setSelectedGame] = useState<number | null>(null);
  const [playByPlay, setPlayByPlay] = useState<any[]>([]);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Simulate play-by-play updates
  useEffect(() => {
    if (selectedGame && autoRefresh) {
      const interval = setInterval(() => {
        setPlayByPlay(prev => [
          {
            time: new Date().toLocaleTimeString(),
            play: `Josh Allen completes pass to Stefon Diggs for 15 yards`,
            impact: "First down BUF",
            fantasy: "+1.5 pts Allen, +2.5 pts Diggs"
          },
          ...prev.slice(0, 9)
        ]);
      }, 30000); // Update every 30 seconds

      return () => clearInterval(interval);
    }
  }, [selectedGame, autoRefresh]);

  const handleStreamSelect = (streamId: string) => {
    if (user?.subscriptionTier === 'bronze') {
      toast({
        title: "Upgrade Required",
        description: "Live streaming requires Silver or Gold subscription",
        variant: "destructive"
      });
      return;
    }
    setActiveStream(streamId);
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                  Championship Streaming Hub
                </h1>
                <p className="text-xl text-yellow-400 font-bold">
                  Live games, fantasy shows, and real-time tracking
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-600 text-white animate-pulse text-lg px-4 py-2">
                  <Wifi className="h-4 w-4 mr-1 inline" />
                  LIVE NOW
                </Badge>
                {user?.subscriptionTier === 'gold' && (
                  <Badge className="bg-yellow-400 text-black text-lg px-4 py-2">
                    <Crown className="h-4 w-4 mr-1 inline" />
                    PREMIUM ACCESS
                  </Badge>
                )}
              </div>
            </div>
          </div>



          {/* Live Game Tracker */}
          <Card className="glass-premium border-red-500/30 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-2xl">
                  <Activity className="h-6 w-6 text-red-500 animate-pulse" />
                  Live Game Tracker
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Badge variant="outline" className="text-xs">
                    EST Timezone
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Refreshes every 15s
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {LIVE_GAMES.map(game => (
                  <div
                    key={game.id}
                    className={`bg-oracle-dark/50 rounded-lg p-4 border cursor-pointer transition-all ${
                      selectedGame === game.id 
                        ? 'border-red-500 shadow-lg shadow-red-500/20' 
                        : 'border-oracle-emerald/20 hover:border-oracle-gold/40'
                    }`}
                    onClick={() => setSelectedGame(game.id)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{game.away.logo}</span>
                        <span className="font-bold">{game.away.team}</span>
                        <span className="text-2xl font-bold">{game.away.score}</span>
                      </div>
                      <div className="text-center">
                        <Badge variant="outline" className="text-xs">
                          {game.channel}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold">{game.home.score}</span>
                        <span className="font-bold">{game.home.team}</span>
                        <span className="text-2xl">{game.home.logo}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-sm">
                      <span className="text-yellow-400">{game.quarter} QTR</span>
                      <span className="font-mono text-yellow-400">{game.time}</span>
                      {game.redzone && (
                        <Badge className="bg-red-600 text-white animate-pulse text-xs">
                          RED ZONE
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Play-by-Play Updates */}
              {selectedGame && (
                <div className="bg-oracle-dark/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-oracle-gold">Play-by-Play Updates</h3>
                    <Button
                      size="sm"
                      variant={autoRefresh ? "default" : "outline"}
                      onClick={() => setAutoRefresh(!autoRefresh)}
                      className="text-xs"
                    >
                      {autoRefresh ? 'Auto-Refresh ON' : 'Auto-Refresh OFF'}
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {playByPlay.length > 0 ? playByPlay.map((play, idx) => (
                      <div key={idx} className="text-sm border-b border-oracle-dark/50 pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-yellow-400 text-xs">{play.time}</span>
                            <p className="text-white">{play.play}</p>
                            <p className="text-oracle-emerald text-xs">{play.fantasy}</p>
                          </div>
                        </div>
                      </div>
                    )) : (
                      <p className="text-yellow-400 text-center">Select a game to see live updates</p>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Streaming Content Tabs */}
          <Tabs defaultValue="youtube" className="space-y-6">
            <TabsList className="glass-morphism p-1">
              <TabsTrigger value="youtube" className="data-[state=active]:bg-yellow-400/20">
                <Youtube className="h-4 w-4 mr-2" />
                YouTube Live
              </TabsTrigger>
              <TabsTrigger value="twitch" className="data-[state=active]:bg-yellow-400/20">
                <Twitch className="h-4 w-4 mr-2" />
                Twitch
              </TabsTrigger>
              <TabsTrigger value="services" className="data-[state=active]:bg-yellow-400/20">
                <Tv className="h-4 w-4 mr-2" />
                Streaming Services
              </TabsTrigger>
              <TabsTrigger value="radio" className="data-[state=active]:bg-yellow-400/20">
                <Radio className="h-4 w-4 mr-2" />
                Podcasts
              </TabsTrigger>
            </TabsList>

            {/* YouTube Live Content */}
            <TabsContent value="youtube">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Youtube className="h-5 w-5 text-white" />
                    Fantasy Football Live Shows
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {YOUTUBE_CHANNELS.map(channel => (
                      <div key={channel.id} className="bg-oracle-dark/50 rounded-lg p-4 border border-oracle-emerald/20">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-white">{channel.name}</h3>
                            <p className="text-sm text-yellow-400">{channel.description}</p>
                          </div>
                          {channel.live && (
                            <Badge className="bg-yellow-400 text-black animate-pulse text-xs">
                              LIVE
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-yellow-400">
                            <Users className="h-3 w-3 inline mr-1" />
                            {channel.subscribers} subscribers
                          </span>
                        </div>
                        <Button 
                          className="w-full bg-white hover:bg-gray-100 text-black border-2 border-white"
                          onClick={() => handleStreamSelect(channel.id)}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Watch Now
                        </Button>
                      </div>
                    ))}
                  </div>

                  {/* Embedded Player */}
                  {activeStream && YOUTUBE_CHANNELS.find(c => c.id === activeStream) && (
                    <div className="mt-6">
                      <div className="aspect-video bg-black rounded-lg overflow-hidden">
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube.com/embed/live_stream?channel=${
                            YOUTUBE_CHANNELS.find(c => c.id === activeStream)?.channelId
                          }&autoplay=1`}
                          title="YouTube Live Stream"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Twitch Content */}
            <TabsContent value="twitch">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Twitch className="h-5 w-5 text-white" />
                    Fantasy Sports Streamers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TWITCH_STREAMERS.map(streamer => (
                      <div key={streamer.id} className="bg-oracle-dark/50 rounded-lg p-4 border border-oracle-emerald/20">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-white">{streamer.name}</h3>
                            <p className="text-sm text-yellow-400">{streamer.description}</p>
                          </div>
                          {streamer.live && (
                            <Badge className="bg-yellow-400 text-black animate-pulse text-xs">
                              LIVE
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-yellow-400">
                            <Users className="h-3 w-3 inline mr-1" />
                            {streamer.viewers} watching
                          </span>
                        </div>
                        <Button 
                          className="w-full bg-white hover:bg-gray-100 text-black border-2 border-white"
                          onClick={() => window.open(`https://twitch.tv/${streamer.channelName}`, '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Watch on Twitch
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Streaming Services */}
            <TabsContent value="services">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tv className="h-5 w-5 text-white" />
                    Official NFL Streaming Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {STREAMING_SERVICES.map(service => (
                      <div key={service.name} className="bg-oracle-dark/50 rounded-lg p-4 border border-oracle-emerald/20">
                        <div className="flex items-start gap-3 mb-3">
                          <span className="text-3xl">{service.icon}</span>
                          <div className="flex-1">
                            <h3 className="font-semibold text-white">{service.name}</h3>
                            <p className="text-sm text-yellow-400">{service.description}</p>
                            <p className="text-yellow-400 font-bold mt-1">{service.price}</p>
                          </div>
                        </div>
                        <div className="space-y-1 mb-3">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-yellow-400">
                              <ChevronRight className="h-3 w-3 text-teal-400" />
                              {feature}
                            </div>
                          ))}
                        </div>
                        <Button 
                          className="w-full bg-yellow-400 hover:bg-yellow-300 text-black border-2 border-yellow-400"
                          onClick={() => window.open(service.link, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Get Access
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Podcasts/Radio */}
            <TabsContent value="radio">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="h-5 w-5 text-oracle-accent" />
                    Fantasy Football Podcasts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-oracle-dark/50 rounded-lg p-4 border border-oracle-emerald/20">
                      <h3 className="font-semibold text-white mb-2">The Fantasy Footballers Podcast</h3>
                      <p className="text-sm text-yellow-400 mb-3">Daily fantasy football advice and entertainment</p>
                      <iframe 
                        src="https://open.spotify.com/embed/show/5vYcxExU2fknNbc3Wjp8vd"
                        width="100%" 
                        height="152" 
                        frameBorder="0" 
                        allowTransparency={true}
                        allow="encrypted-media"
                        className="rounded"
                      />
                    </div>
                    <div className="bg-oracle-dark/50 rounded-lg p-4 border border-oracle-emerald/20">
                      <h3 className="font-semibold text-white mb-2">ESPN Fantasy Focus Football</h3>
                      <p className="text-sm text-yellow-400 mb-3">Expert analysis from ESPN's fantasy team</p>
                      <iframe 
                        src="https://open.spotify.com/embed/show/2Ux5fCwXfCXlsinFbL5n8F"
                        width="100%" 
                        height="152" 
                        frameBorder="0" 
                        allowTransparency={true}
                        allow="encrypted-media"
                        className="rounded"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Premium Upgrade CTA */}
          {user?.subscriptionTier === 'bronze' && (
            <Card className="glass-premium border-yellow-400/30 mt-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                      Unlock Full Streaming Access
                    </h3>
                    <p className="text-yellow-400">
                      Get unlimited access to all streams, real-time tracking, and exclusive content
                    </p>
                  </div>
                  <Button 
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold"
                    onClick={() => window.location.href = '/subscribe'}
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to Gold
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Small disclaimer at bottom */}
      <div className="bg-gray-900/50 border-t border-blue-400/20 py-3 px-6">
        <div className="max-w-7xl mx-auto text-xs text-gray-500 text-center">
          <p>All streaming links direct to official third-party platforms (YouTube, Twitch, NFL Network, ESPN) | We do not host content</p>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
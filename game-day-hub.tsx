import { useState } from "react";
import { NavigationBar } from "@/components/NavigationBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DataSourceBadge } from "@/components/DataSourceBadge";
import { 
  Trophy, Tv, MessageSquare, TrendingUp, Clock, Play, 
  Activity, Users, Shield, AlertCircle, Youtube, Twitch
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface GameScore {
  HomeTeam: string;
  AwayTeam: string;
  HomeScore: number;
  AwayScore: number;
  Quarter: string;
  TimeRemaining: string;
  Status: string;
}

export default function GameDayHub() {
  const [selectedStream, setSelectedStream] = useState<'youtube' | 'twitch'>('youtube');
  
  // Live Scores
  const { data: scores, isLoading: scoresLoading } = useQuery({
    queryKey: ['/api/espn/scoreboard'],
    refetchInterval: 30000,
    staleTime: 20000
  });

  // AI Insights
  const { data: insights } = useQuery({
    queryKey: ['/api/ai/game-insights'],
    staleTime: 60000
  });

  return (
    <div className="bg-black text-white font-inter min-h-screen">
      <NavigationBar />
      
      <div className="pt-20 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold font-bold text-yellow-400 mb-2">
              GAME DAY COMMAND CENTER
            </h1>
            <p className="text-gray-400">Live scores, streams, and AI-powered insights</p>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Live Scores Column */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-900/80 border-teal-400/30">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-teal-400 flex items-center gap-2">
                      <Trophy className="h-5 w-5" />
                      Live Scores
                    </CardTitle>
                    <DataSourceBadge source="espn" />
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px]">
                    {scoresLoading ? (
                      <div className="text-center py-8">
                        <Activity className="h-8 w-8 animate-spin mx-auto text-teal-400" />
                        <p className="text-gray-500 mt-2">Loading scores...</p>
                      </div>
                    ) : (scores as any)?.events?.length > 0 ? (
                      <div className="space-y-3">
                        {(scores as any).events.map((game: any, idx: number) => (
                          <Card key={idx} className="bg-gray-800/50 border-gray-700 p-3">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant={game.status.type.state === 'in' ? 'default' : 'secondary'}>
                                {game.status.type.detail}
                              </Badge>
                              {game.status.type.state === 'in' && (
                                <div className="flex items-center gap-1 text-red-500">
                                  <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                                  <span className="text-xs">LIVE</span>
                                </div>
                              )}
                            </div>
                            
                            <div className="space-y-2">
                              {game.competitions[0].competitors.map((team: any) => (
                                <div key={team.id} className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className={`text-sm ${team.homeAway === 'home' ? 'font-semibold' : ''}`}>
                                      {team.team.abbreviation}
                                    </span>
                                  </div>
                                  <span className="text-xl font-bold text-yellow-400">
                                    {team.score}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Trophy className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>No games in progress</p>
                        <p className="text-sm mt-1">Check back on game day!</p>
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Streaming & Chat Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stream Links */}
              <Card className="bg-gray-900/80 border-teal-400/30">
                <CardHeader>
                  <CardTitle className="text-teal-400 flex items-center gap-2">
                    <Tv className="h-5 w-5" />
                    Live Streams
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs value={selectedStream} onValueChange={(v: any) => setSelectedStream(v)}>
                    <TabsList className="grid grid-cols-2 bg-gray-800">
                      <TabsTrigger value="youtube" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                        <Youtube className="h-4 w-4 mr-2" />
                        YouTube
                      </TabsTrigger>
                      <TabsTrigger value="twitch" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
                        <Twitch className="h-4 w-4 mr-2" />
                        Twitch
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="youtube" className="mt-4">
                      <div className="grid grid-cols-2 gap-3">
                        <Button 
                          variant="outline" 
                          className="border-gray-700 hover:border-teal-400"
                          onClick={() => window.open('https://www.youtube.com/watch?v=RjnLmPOYEpE', '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          RedZone Live
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-gray-700 hover:border-teal-400" 
                          onClick={() => window.open('https://www.youtube.com/c/nfl', '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          NFL Channel
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-gray-700 hover:border-teal-400"
                          onClick={() => window.open('https://www.youtube.com/watch?v=live_stream', '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          ESPN Live
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-gray-700 hover:border-teal-400"
                          onClick={() => window.open('https://www.youtube.com/user/NFL', '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Game Highlights
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="twitch" className="mt-4">
                      <div className="grid grid-cols-2 gap-3">
                        <Button 
                          variant="outline"
                          className="border-gray-700 hover:border-purple-400"
                          onClick={() => window.open('https://www.twitch.tv/directory/category/sports', '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Sports Streams
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-gray-700 hover:border-purple-400"
                          onClick={() => window.open('https://www.twitch.tv/primevideo', '_blank')}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Prime Video
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* AI In-Game Adjustments */}
              <Card className="bg-gray-900/80 border-teal-400/30">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-teal-400 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      AI Live Adjustments
                    </CardTitle>
                    <DataSourceBadge source="openai" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {insights ? (
                      <>
                        <div className="bg-green-900/20 border border-green-400/30 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="h-4 w-4 text-green-400" />
                            <span className="text-green-400 font-semibold">Start</span>
                          </div>
                          <p className="text-sm text-gray-300">
                            {(insights as any)?.start || "Derrick Henry - Game script favors heavy rushing"}
                          </p>
                        </div>
                        
                        <div className="bg-red-900/20 border border-red-400/30 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="h-4 w-4 text-red-400" />
                            <span className="text-red-400 font-semibold">Sit</span>
                          </div>
                          <p className="text-sm text-gray-300">
                            {(insights as any)?.sit || "Mike Evans - Questionable with limited snaps expected"}
                          </p>
                        </div>
                        
                        <div className="bg-yellow-900/20 border border-yellow-400/30 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-yellow-400" />
                            <span className="text-yellow-400 font-semibold">Watch</span>
                          </div>
                          <p className="text-sm text-gray-300">
                            {(insights as any)?.watch || "Ravens defense struggling - Start opposing QBs with confidence"}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>AI insights activate during games</p>
                        <p className="text-sm mt-1">Check back on Sunday!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Live Chat Placeholder */}
              <Card className="bg-gray-900/80 border-teal-400/30">
                <CardHeader>
                  <CardTitle className="text-teal-400 flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Game Day Chat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p className="font-semibold mb-2">Coming Soon!</p>
                    <p className="text-sm">Chat with other championship contenders during games</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
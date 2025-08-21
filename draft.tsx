import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";

import { AIChat } from "@/components/AIChat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Trophy, TrendingUp, TrendingDown, Users, Target, Brain, Zap, Crown, AlertTriangle, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";


export default function Draft() {
  const [searchTerm, setSearchTerm] = useState("");
  const [draftBoard, setDraftBoard] = useState<any[]>([]);
  const [leagueSize, setLeagueSize] = useState<"8" | "10" | "12">("10");
  const [currentPick, setCurrentPick] = useState(1);
  const [scoringType, setScoringType] = useState<"standard" | "half-ppr" | "ppr" | "best-ball">("standard");
  const [leagueType, setLeagueType] = useState<"redraft" | "dynasty" | "keeper">("redraft");
  const [isSuperflex, setIsSuperflex] = useState(false);
  const [draftTimer, setDraftTimer] = useState(90); // 90 second timer
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [nflCountdown, setNflCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const { user } = useAuth();
  const { toast } = useToast();

  // Auto-save draft picks - removed for now as hook doesn't exist
  
  const { data: players } = useQuery<any[]>({
    queryKey: ['/api/players']
  });
  
  const { data: adpData } = useQuery<any[]>({
    queryKey: ['/api/adp']
  });
  
  const { data: teams } = useQuery<any[]>({
    queryKey: ['/api/teams']
  });

  // Map ADP data to players
  const playersWithAdp = players?.map((player: any) => {
    const adp = adpData?.find((a: any) => a.playerId === player.id);
    const team = teams?.find((t: any) => t.id === player.teamId);
    return {
      ...player,
      teamAbbr: team?.abbreviation || 'FA',
      teamName: team?.name || 'Free Agent',
      overallAdp: adp?.overallAdp || 999,
      pprAdp: adp?.pprAdp || 999,
      dynastyAdp: adp?.dynastyAdp || 999,
      bestBallAdp: adp?.bestBallAdp || 999,
      trending: adp?.trending || 'steady',
      trendValue: adp?.trendValue || 0
    };
  }).sort((a: any, b: any) => a.overallAdp - b.overallAdp);

  const filteredPlayers = playersWithAdp?.filter((player: any) => 
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.teamAbbr.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToDraftBoard = (player: any) => {
    if (!draftBoard.find(p => p.id === player.id)) {
      setDraftBoard([...draftBoard, player]);
    }
  };

  const removeFromDraftBoard = (playerId: number) => {
    setDraftBoard(draftBoard.filter(p => p.id !== playerId));
  };

  const handleDraft = (player: any) => {
    addToDraftBoard(player);
    setCurrentPick(currentPick + 1);
    toast({
      title: "Player Drafted!",
      description: `${player.name} added to your board at pick ${currentPick}`,
    });
  };

  const totalPicks = parseInt(leagueSize) * 15; // 15 rounds standard
  const currentRound = Math.ceil(currentPick / parseInt(leagueSize));
  const pickInRound = ((currentPick - 1) % parseInt(leagueSize)) + 1;
  
  // Position analysis for roster construction
  const positionCounts = draftBoard.reduce((acc: any, player: any) => {
    acc[player.position] = (acc[player.position] || 0) + 1;
    return acc;
  }, {});
  
  const getPositionNeed = (position: string) => {
    const counts = positionCounts[position] || 0;
    const needs: any = { QB: 1, RB: 2, WR: 3, TE: 1, K: 1, DST: 1 };
    return counts < (needs[position] || 0) ? 'High' : counts < (needs[position] || 0) + 1 ? 'Medium' : 'Low';
  };
  
  // Timer effects
  useEffect(() => {
    let interval: any;
    if (isTimerActive && draftTimer > 0) {
      interval = setInterval(() => {
        setDraftTimer(prev => prev - 1);
      }, 1000);
    } else if (draftTimer === 0) {
      setIsTimerActive(false);
      setDraftTimer(90);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, draftTimer]);

  // NFL Kickoff Countdown
  useEffect(() => {
    const calculateNflCountdown = () => {
      // NFL 2025 Season starts September 4, 2025 at 8:20 PM ET
      const nflKickoff = new Date('2025-09-04T20:20:00-04:00');
      const now = new Date();
      const difference = nflKickoff.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setNflCountdown({ days, hours, minutes, seconds });
      } else {
        setNflCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateNflCountdown();
    const interval = setInterval(calculateNflCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-white font-georgia overflow-x-hidden min-h-screen">
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h1 className="font-georgia font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                  Championship Draft Assistant
                </h1>
                <p className="text-xl text-yellow-400 mb-4">
                  Build your championship team with AI-powered draft recommendations
                </p>
                
                {/* Prominent NFL Kickoff Banner */}
                <div className="bg-gradient-to-r from-yellow-400/20 to-teal-500/20 rounded-lg p-4 border border-yellow-400/30 mb-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-yellow-400 mb-2">🏆 NFL 2025 Season Countdown 🏆</div>
                    <div className="text-3xl font-georgia font-bold text-white mb-1">
                      {nflCountdown.days} Days • {nflCountdown.hours} Hours • {nflCountdown.minutes} Minutes
                    </div>
                    <div className="text-sm text-yellow-400/80">
                      September 4, 2025 • 8:20 PM ET • Get Ready for Championship Season!
                    </div>
                  </div>
                </div>

              </div>
              <div className="mt-4 md:mt-0">
                <Card className="glass-premium border-yellow-500/30 p-4">
                  <div className="space-y-4">
                    {/* League Settings Row 1 */}
                    <div className="flex items-center gap-4">
                      <div>
                        <label className="text-sm text-yellow-400 block mb-1">League Size</label>
                        <Select value={leagueSize} onValueChange={(value: "8" | "10" | "12") => setLeagueSize(value)}>
                          <SelectTrigger className="w-32 bg-gray-800/50 border-yellow-400/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="8">8 Teams</SelectItem>
                            <SelectItem value="10">10 Teams</SelectItem>
                            <SelectItem value="12">12 Teams</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm text-yellow-400 block mb-1">Scoring</label>
                        <Select value={scoringType} onValueChange={(value: any) => setScoringType(value)}>
                          <SelectTrigger className="w-32 bg-gray-800/50 border-yellow-400/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="half-ppr">Half PPR</SelectItem>
                            <SelectItem value="ppr">Full PPR</SelectItem>
                            <SelectItem value="best-ball">Best Ball</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm text-yellow-400 block mb-1">League Type</label>
                        <Select value={leagueType} onValueChange={(value: any) => setLeagueType(value)}>
                          <SelectTrigger className="w-32 bg-gray-800/50 border-yellow-400/30">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="redraft">Redraft</SelectItem>
                            <SelectItem value="dynasty">Dynasty</SelectItem>
                            <SelectItem value="keeper">Keeper</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    {/* League Settings Row 2 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="superflex"
                          checked={isSuperflex}
                          onChange={(e) => setIsSuperflex(e.target.checked)}
                          className="w-4 h-4 text-yellow-400 bg-gray-800 border-yellow-400/30 rounded focus:ring-yellow-400"
                        />
                        <label htmlFor="superflex" className="text-sm text-yellow-400 cursor-pointer">
                          Superflex League
                        </label>
                        {isSuperflex && (
                          <Badge className="bg-purple-500/20 text-purple-400 text-xs">
                            QB Premium
                          </Badge>
                        )}
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-yellow-400">Current Pick</div>
                        <div className="text-2xl font-bold text-yellow-400">
                          {currentPick}/{totalPicks}
                        </div>
                        <div className="text-xs text-yellow-400">
                          Round {currentRound}, Pick {pickInRound}
                        </div>
                        
                        {/* NFL Kickoff Countdown */}
                        <div className="mt-4 border-t border-yellow-400/30 pt-4">
                          <div className="text-sm text-yellow-400 mb-2">🏈 NFL Kickoff 2025</div>
                          <div className="text-lg font-bold text-yellow-400 mb-2">
                            {nflCountdown.days}d {nflCountdown.hours}h {nflCountdown.minutes}m {nflCountdown.seconds}s
                          </div>
                          <div className="text-xs text-yellow-400/70 mb-3">
                            Sept 4, 2025 • 8:20 PM ET
                          </div>
                        </div>

                        {/* Draft Timer */}
                        <div className="border-t border-yellow-400/30 pt-4">
                          <div className="text-sm text-yellow-400 mb-2">Draft Timer</div>
                          <div className={`text-3xl font-bold ${draftTimer < 30 ? 'text-red-400 animate-pulse' : 'text-yellow-400'}`}>
                            {Math.floor(draftTimer / 60)}:{(draftTimer % 60).toString().padStart(2, '0')}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => setIsTimerActive(!isTimerActive)}
                            className="mt-2 bg-teal-600 hover:bg-teal-500 text-white border-teal-600"
                          >
                            {isTimerActive ? 'Pause' : 'Start'} Timer
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Available Players */}
            <div className="lg:col-span-2">
              <Card className="glass-premium border-2 border-yellow-400/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="font-bold text-yellow-400">Available Players</span>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-400" />
                      <span className="text-sm text-yellow-400">Top {filteredPlayers?.length || 0} Players</span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-yellow-400" />
                    <Input
                      placeholder="Search players..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-gray-800/50 border-yellow-400/30"
                    />
                  </div>

                  <Tabs defaultValue="standard" className="mb-4">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="standard">Standard</TabsTrigger>
                      <TabsTrigger value="ppr">PPR</TabsTrigger>
                      <TabsTrigger value="dynasty">Dynasty</TabsTrigger>
                      <TabsTrigger value="bestball">Best Ball</TabsTrigger>
                    </TabsList>

                    <TabsContent value="standard" className="space-y-2 max-h-[600px] overflow-y-auto">
                      {filteredPlayers?.slice(0, 50).map((player: any) => (
                        <div key={player.id} className="p-3 bg-gray-800/50 rounded-lg flex items-center justify-between hover:bg-gray-800/70 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center">
                              <span className="text-xs font-bold text-black">{player.overallAdp.toFixed(0)}</span>
                            </div>
                            <div>
                              <div className="font-semibold flex items-center gap-2">
                                {player.name}
                                {/* Position Need Indicator */}
                                {getPositionNeed(player.position) === 'High' && (
                                  <Badge className="bg-red-500/20 text-red-400 text-xs">NEED</Badge>
                                )}
                                {/* Value Pick Indicator */}
                                {currentPick < player.overallAdp - 10 && (
                                  <Badge className="bg-green-500/20 text-green-400 text-xs">VALUE</Badge>
                                )}
                                {currentPick > player.overallAdp + 15 && (
                                  <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">REACH</Badge>
                                )}
                              </div>
                              <div className="text-xs text-yellow-400">
                                {player.position} • {player.teamAbbr} • ADP: {player.overallAdp.toFixed(1)}
                              </div>
                            </div>
                            {player.trending === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
                            {player.trending === 'down' && <TrendingDown className="h-4 w-4 text-red-500" />}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleDraft(player)}
                            className="bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 border border-yellow-400"
                            data-testid={`draft-standard-${player.id}`}
                          >
                            Draft
                          </Button>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="ppr" className="space-y-2 max-h-[600px] overflow-y-auto">
                      {filteredPlayers?.sort((a: any, b: any) => a.pprAdp - b.pprAdp).slice(0, 50).map((player: any) => (
                        <div key={player.id} className="p-3 bg-gray-800/50 rounded-lg flex items-center justify-between hover:bg-gray-800/70 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center">
                              <span className="text-xs font-bold text-black">{player.pprAdp.toFixed(0)}</span>
                            </div>
                            <div>
                              <div className="font-semibold">{player.name}</div>
                              <div className="text-xs text-yellow-400">
                                {player.position} • {player.teamAbbr}
                              </div>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleDraft(player)}
                            className="bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 border border-yellow-400"
                            data-testid={`draft-ppr-${player.id}`}
                          >
                            Draft
                          </Button>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="dynasty" className="space-y-2 max-h-[600px] overflow-y-auto">
                      {filteredPlayers?.sort((a: any, b: any) => a.dynastyAdp - b.dynastyAdp).slice(0, 50).map((player: any) => (
                        <div key={player.id} className="p-3 bg-gray-800/50 rounded-lg flex items-center justify-between hover:bg-gray-800/70 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center">
                              <span className="text-xs font-bold text-black">{player.dynastyAdp.toFixed(0)}</span>
                            </div>
                            <div>
                              <div className="font-semibold">{player.name}</div>
                              <div className="text-xs text-yellow-400">
                                {player.position} • {player.teamAbbr}
                              </div>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => addToDraftBoard(player)}
                            className="bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 border border-yellow-400"
                          >
                            Draft
                          </Button>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="bestball" className="space-y-2 max-h-[600px] overflow-y-auto">
                      {filteredPlayers?.sort((a: any, b: any) => a.bestBallAdp - b.bestBallAdp).slice(0, 50).map((player: any) => (
                        <div key={player.id} className="p-3 bg-gray-800/50 rounded-lg flex items-center justify-between hover:bg-gray-800/70 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center">
                              <span className="text-xs font-bold text-black">{player.bestBallAdp.toFixed(0)}</span>
                            </div>
                            <div>
                              <div className="font-semibold">{player.name}</div>
                              <div className="text-xs text-yellow-400">
                                {player.position} • {player.teamAbbr}
                              </div>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => addToDraftBoard(player)}
                            className="bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 border border-yellow-400"
                          >
                            Draft
                          </Button>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Right Panel - Your Draft Board */}
            <div>
              <Card className="glass-premium border-2 border-yellow-400/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="font-bold text-yellow-400">Your Draft Board</span>
                    <Target className="h-5 w-5 text-yellow-400" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Position Need Summary */}
                  <div className="mb-4 p-3 bg-yellow-400/10 rounded-lg">
                    <h4 className="text-sm font-bold text-yellow-400 mb-2">Roster Construction</h4>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>QB: {positionCounts.QB || 0}/2 <span className={`ml-1 ${getPositionNeed('QB') === 'High' ? 'text-red-400' : 'text-green-400'}`}>({getPositionNeed('QB')})</span></div>
                      <div>RB: {positionCounts.RB || 0}/4 <span className={`ml-1 ${getPositionNeed('RB') === 'High' ? 'text-red-400' : 'text-green-400'}`}>({getPositionNeed('RB')})</span></div>
                      <div>WR: {positionCounts.WR || 0}/5 <span className={`ml-1 ${getPositionNeed('WR') === 'High' ? 'text-red-400' : 'text-green-400'}`}>({getPositionNeed('WR')})</span></div>
                      <div>TE: {positionCounts.TE || 0}/2 <span className={`ml-1 ${getPositionNeed('TE') === 'High' ? 'text-red-400' : 'text-green-400'}`}>({getPositionNeed('TE')})</span></div>
                      <div>K: {positionCounts.K || 0}/1 <span className={`ml-1 ${getPositionNeed('K') === 'High' ? 'text-red-400' : 'text-green-400'}`}>({getPositionNeed('K')})</span></div>
                      <div>DST: {positionCounts.DST || 0}/1 <span className={`ml-1 ${getPositionNeed('DST') === 'High' ? 'text-red-400' : 'text-green-400'}`}>({getPositionNeed('DST')})</span></div>
                    </div>
                  </div>
                  
                  {draftBoard.length === 0 ? (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 mx-auto mb-2 text-yellow-400" />
                      <p className="text-yellow-400">No players drafted yet</p>
                      <p className="text-sm text-yellow-400 mt-1">Select players from the left</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                      {draftBoard.map((player, index) => (
                        <div key={player.id} className="p-3 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-yellow-400 font-bold">#{index + 1}</span>
                              <div>
                                <div className="font-semibold text-sm flex items-center gap-2">
                                  {player.name}
                                  {/* Draft Grade Badge */}
                                  {index + 1 < player.overallAdp - 10 && (
                                    <Badge className="bg-green-500/20 text-green-400 text-xs">STEAL</Badge>
                                  )}
                                  {index + 1 > player.overallAdp + 15 && (
                                    <Badge className="bg-red-500/20 text-red-400 text-xs">REACH</Badge>
                                  )}
                                </div>
                                <div className="text-xs text-yellow-400">
                                  {player.position} • {player.teamAbbr} • Pick vs ADP: {(index + 1 - player.overallAdp).toFixed(1)}
                                </div>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeFromDraftBoard(player.id)}
                              className="text-red-400 hover:bg-red-400/20"
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {!user && (
                    <div className="mt-4 p-3 bg-yellow-400/10 rounded-lg">
                      <p className="text-xs text-yellow-400">Sign in to save your draft board</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
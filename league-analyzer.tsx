import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Trophy, Brain, Zap, TrendingUp, Users, Target, Gift, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function LeagueAnalyzer() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [formData, setFormData] = useState({
    leagueName: "",
    leagueSize: "10",
    scoringFormat: "ppr",
    leagueType: "redraft",
    draftPosition: "",
    rosterFormat: "standard",
    customRules: "",
    email: ""
  });

  const handleAnalyze = async () => {
    if (!formData.leagueName || !formData.draftPosition || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = {
        strategy: {
          early: "Zero-RB strategy recommended for pick #" + formData.draftPosition,
          mid: "Target high-upside WR2s in rounds 3-5",
          late: "Stack QB with pass catchers in rounds 8-10"
        },
        targetPlayers: [
          { round: 1, players: ["Christian McCaffrey", "Tyreek Hill", "Justin Jefferson"] },
          { round: 2, players: ["Garrett Wilson", "Chris Olave", "Calvin Ridley"] },
          { round: 3, players: ["James Cook", "Rachaad White", "Javonte Williams"] }
        ],
        avoidPlayers: ["Players coming off major injuries", "Rookie RBs in committees"],
        weeklyTips: [
          "Stream defenses against bottom-5 offenses",
          "Target RBs facing teams allowing 100+ rush yards/game",
          "Flex WRs in games with 50+ point totals"
        ],
        winProbability: Math.floor(Math.random() * 30) + 60,
        projectedFinish: Math.floor(Math.random() * 3) + 1
      };
      
      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete!",
        description: "Your personalized league strategy is ready",
      });
    }, 3000);
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 rounded-full mb-4">
              <Gift className="h-5 w-5 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">FREE LEAGUE ANALYZER</span>
            </div>
            
            <h1 className="font-bold font-bold text-5xl md:text-7xl mb-4 text-white">
              AI League <span className="text-yellow-400">Analyzer</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get a custom championship strategy based on your exact league settings. 
              Our AI analyzes thousands of scenarios to give you the perfect draft and season plan.
            </p>
          </motion.div>

          {!analysis ? (
            <Card className="glass-premium border-yellow-500/30">
              <CardHeader>
                <CardTitle className="font-bold text-2xl text-yellow-400">
                  Enter Your League Details
                </CardTitle>
                <CardDescription className="text-gray-400">
                  The more details you provide, the better your custom strategy will be
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="leagueName">League Name *</Label>
                    <Input
                      id="leagueName"
                      placeholder="e.g., Office Champions League"
                      value={formData.leagueName}
                      onChange={(e) => setFormData({...formData, leagueName: e.target.value})}
                      className="bg-gray-900/50 border-gray-700"
                      data-testid="input-league-name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="leagueSize">League Size *</Label>
                    <Select value={formData.leagueSize} onValueChange={(v) => setFormData({...formData, leagueSize: v})}>
                      <SelectTrigger className="bg-gray-900/50 border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="8">8 Teams</SelectItem>
                        <SelectItem value="10">10 Teams</SelectItem>
                        <SelectItem value="12">12 Teams</SelectItem>
                        <SelectItem value="14">14 Teams</SelectItem>
                        <SelectItem value="16">16 Teams</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="scoringFormat">Scoring Format *</Label>
                    <Select value={formData.scoringFormat} onValueChange={(v) => setFormData({...formData, scoringFormat: v})}>
                      <SelectTrigger className="bg-gray-900/50 border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="halfppr">Half PPR</SelectItem>
                        <SelectItem value="ppr">PPR</SelectItem>
                        <SelectItem value="superflex">Superflex</SelectItem>
                        <SelectItem value="bestball">Best Ball</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="leagueType">League Type *</Label>
                    <Select value={formData.leagueType} onValueChange={(v) => setFormData({...formData, leagueType: v})}>
                      <SelectTrigger className="bg-gray-900/50 border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="redraft">Redraft</SelectItem>
                        <SelectItem value="dynasty">Dynasty</SelectItem>
                        <SelectItem value="keeper">Keeper</SelectItem>
                        <SelectItem value="bestball">Best Ball</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="draftPosition">Your Draft Position *</Label>
                    <Input
                      id="draftPosition"
                      type="number"
                      placeholder="e.g., 3"
                      value={formData.draftPosition}
                      onChange={(e) => setFormData({...formData, draftPosition: e.target.value})}
                      className="bg-gray-900/50 border-gray-700"
                      data-testid="input-draft-position"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="rosterFormat">Roster Format</Label>
                    <Select value={formData.rosterFormat} onValueChange={(v) => setFormData({...formData, rosterFormat: v})}>
                      <SelectTrigger className="bg-gray-900/50 border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">1QB, 2RB, 2WR, 1TE, 1FLEX</SelectItem>
                        <SelectItem value="superflex">2QB, 2RB, 3WR, 1TE, 2FLEX</SelectItem>
                        <SelectItem value="3wr">1QB, 2RB, 3WR, 1TE, 1FLEX</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="customRules">Custom Rules or Notes (Optional)</Label>
                  <Textarea
                    id="customRules"
                    placeholder="e.g., Bonus points for 100-yard games, keeper penalties, etc."
                    value={formData.customRules}
                    onChange={(e) => setFormData({...formData, customRules: e.target.value})}
                    className="bg-gray-900/50 border-gray-700 min-h-[100px]"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address * (to save your analysis)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-gray-900/50 border-gray-700"
                    data-testid="input-email"
                  />
                </div>
                
                <Button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                  data-testid="button-analyze"
                >
                  {isAnalyzing ? (
                    <>
                      <Brain className="mr-2 h-5 w-5 animate-pulse" />
                      AI Analyzing Your League...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-5 w-5" />
                      Get My Free Championship Strategy
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Results Header */}
              <Card className="glass-premium border-green-500/50 bg-gradient-to-br from-green-900/20 to-green-800/10">
                <CardContent className="p-8 text-center">
                  <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                  <h2 className="font-bold text-3xl font-bold mb-2 text-white">
                    Your Championship Strategy is Ready!
                  </h2>
                  <div className="flex justify-center gap-8 mt-6">
                    <div>
                      <p className="text-gray-400">Win Probability</p>
                      <p className="text-3xl font-bold text-green-400">{analysis.winProbability}%</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Projected Finish</p>
                      <p className="text-3xl font-bold text-yellow-400">#{analysis.projectedFinish}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Draft Strategy */}
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-yellow-400" />
                    Your Custom Draft Strategy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-1">Early Rounds (1-4)</p>
                      <p className="text-gray-300">{analysis.strategy.early}</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-1">Middle Rounds (5-9)</p>
                      <p className="text-gray-300">{analysis.strategy.mid}</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-1">Late Rounds (10+)</p>
                      <p className="text-gray-300">{analysis.strategy.late}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Target Players */}
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-yellow-400" />
                    Target These Players
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analysis.targetPlayers.map((round: any, idx: number) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="text-yellow-400 font-bold">R{round.round}:</span>
                        <div className="flex flex-wrap gap-2">
                          {round.players.map((player: string) => (
                            <span key={player} className="px-3 py-1 bg-green-900/30 border border-green-500/30 rounded-full text-sm">
                              {player}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Weekly Tips */}
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-yellow-400" />
                    Season-Long Success Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysis.weeklyTips.map((tip: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="glass-premium border-yellow-500/50 bg-gradient-to-r from-yellow-900/20 to-orange-900/20">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">Want Real-Time Updates & AI Coaching?</h3>
                  <p className="text-gray-300 mb-6">
                    Upgrade to Gold for live predictions, instant trade analysis, and 24/7 AI assistance
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={() => setLocation("/subscribe")}
                      className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                      data-testid="button-upgrade"
                    >
                      Upgrade to Gold - Win Your League
                    </Button>
                    <Button
                      onClick={() => setAnalysis(null)}
                      variant="outline"
                      className="border-gray-600"
                    >
                      Analyze Another League
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
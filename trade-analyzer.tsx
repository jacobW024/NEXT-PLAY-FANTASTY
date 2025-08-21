import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, TrendingUp, TrendingDown, Brain, Search, Plus, X, CheckCircle, AlertCircle, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

interface Player {
  id: string;
  name: string;
  position: string;
  team: string;
}

export default function TradeAnalyzer() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [tradeResult, setTradeResult] = useState<any>(null);
  
  const [givingPlayers, setGivingPlayers] = useState<string[]>([""]);
  const [receivingPlayers, setReceivingPlayers] = useState<string[]>([""]);
  
  const addGivingPlayer = () => setGivingPlayers([...givingPlayers, ""]);
  const addReceivingPlayer = () => setReceivingPlayers([...receivingPlayers, ""]);
  
  const removeGivingPlayer = (index: number) => {
    setGivingPlayers(givingPlayers.filter((_, i) => i !== index));
  };
  
  const removeReceivingPlayer = (index: number) => {
    setReceivingPlayers(receivingPlayers.filter((_, i) => i !== index));
  };
  
  const updateGivingPlayer = (index: number, value: string) => {
    const updated = [...givingPlayers];
    updated[index] = value;
    setGivingPlayers(updated);
  };
  
  const updateReceivingPlayer = (index: number, value: string) => {
    const updated = [...receivingPlayers];
    updated[index] = value;
    setReceivingPlayers(updated);
  };
  
  const analyzeTrade = async () => {
    const validGiving = givingPlayers.filter(p => p.trim());
    const validReceiving = receivingPlayers.filter(p => p.trim());
    
    if (validGiving.length === 0 || validReceiving.length === 0) {
      toast({
        title: "Missing Players",
        description: "Please enter at least one player on each side",
        variant: "destructive"
      });
      return;
    }
    
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockResult = {
        winner: Math.random() > 0.5 ? "you" : "them",
        yourScore: Math.floor(Math.random() * 30) + 70,
        theirScore: Math.floor(Math.random() * 30) + 70,
        recommendation: Math.random() > 0.3 ? "ACCEPT" : "DECLINE",
        confidence: Math.floor(Math.random() * 30) + 70,
        analysis: {
          immediate: "You're gaining a top-5 WR but losing RB depth",
          restOfSeason: "This trade improves your playoff chances by 15%",
          scheduleImpact: "Your new players have easier matchups weeks 14-17",
          injuries: "No major injury concerns with incoming players"
        },
        alternativeTrades: [
          "Consider asking for their RB2 instead of WR3",
          "Counter with removing the TE from the deal",
          "Ask them to include a future draft pick"
        ],
        fairnessScore: 85,
        leagueVote: {
          likely: "70% chance of league approval",
          concerns: "Some may view as slightly lopsided"
        }
      };
      
      setTradeResult(mockResult);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete!",
        description: mockResult.recommendation === "ACCEPT" ? "This trade benefits you!" : "You should reconsider this trade",
      });
    }, 2000);
  };
  
  const findTrades = () => {
    toast({
      title: "Trade Finder",
      description: "AI is scanning your league for optimal trade partners...",
    });
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-bold font-bold text-5xl md:text-7xl mb-4 text-white">
              AI Trade <span className="text-yellow-400">Analyzer</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get instant AI analysis on any trade. Know who wins, by how much, and what to counter with.
            </p>
          </motion.div>

          {/* Trade Input Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* You Give */}
            <Card className="glass-premium border-red-500/30">
              <CardHeader>
                <CardTitle className="text-red-400 flex items-center gap-2">
                  <ArrowRight className="h-5 w-5" />
                  You Give
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {givingPlayers.map((player, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Enter player name..."
                      value={player}
                      onChange={(e) => updateGivingPlayer(index, e.target.value)}
                      className="bg-gray-900/50 border-gray-700"
                      data-testid={`input-give-player-${index}`}
                    />
                    {givingPlayers.length > 1 && (
                      <Button
                        onClick={() => removeGivingPlayer(index)}
                        variant="ghost"
                        size="icon"
                        className="text-red-400"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  onClick={addGivingPlayer}
                  variant="outline"
                  className="w-full border-gray-600"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Player
                </Button>
              </CardContent>
            </Card>
            
            {/* You Receive */}
            <Card className="glass-premium border-green-500/30">
              <CardHeader>
                <CardTitle className="text-green-400 flex items-center gap-2">
                  <ArrowLeft className="h-5 w-5" />
                  You Receive
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {receivingPlayers.map((player, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Enter player name..."
                      value={player}
                      onChange={(e) => updateReceivingPlayer(index, e.target.value)}
                      className="bg-gray-900/50 border-gray-700"
                      data-testid={`input-receive-player-${index}`}
                    />
                    {receivingPlayers.length > 1 && (
                      <Button
                        onClick={() => removeReceivingPlayer(index)}
                        variant="ghost"
                        size="icon"
                        className="text-red-400"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  onClick={addReceivingPlayer}
                  variant="outline"
                  className="w-full border-gray-600"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Player
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <Button
              onClick={analyzeTrade}
              disabled={isAnalyzing}
              className="flex-1 h-14 text-lg font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
              data-testid="button-analyze-trade"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="mr-2 h-5 w-5 animate-pulse" />
                  AI Analyzing Trade...
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-5 w-5" />
                  Analyze This Trade
                </>
              )}
            </Button>
            
            <Button
              onClick={findTrades}
              variant="outline"
              className="flex-1 h-14 text-lg font-bold border-yellow-500/50 text-yellow-400"
              data-testid="button-find-trades"
            >
              <Search className="mr-2 h-5 w-5" />
              Find Me Trades
            </Button>
          </div>
          
          {/* Trade Result */}
          {tradeResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Main Result */}
              <Card className={`glass-premium border-2 ${
                tradeResult.recommendation === "ACCEPT" ? "border-green-500/50" : "border-red-500/50"
              }`}>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    {tradeResult.recommendation === "ACCEPT" ? (
                      <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    ) : (
                      <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
                    )}
                    <h2 className="text-3xl font-bold mb-2">
                      {tradeResult.recommendation === "ACCEPT" ? "ACCEPT THIS TRADE" : "DECLINE THIS TRADE"}
                    </h2>
                    <p className="text-xl text-gray-300">
                      {tradeResult.confidence}% Confidence
                    </p>
                  </div>
                  
                  {/* Score Comparison */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className={`text-center p-4 rounded-lg ${
                      tradeResult.winner === "you" ? "bg-green-900/30" : "bg-gray-900/30"
                    }`}>
                      <p className="text-sm text-gray-400 mb-1">Your Value</p>
                      <p className="text-3xl font-bold">{tradeResult.yourScore}</p>
                      {tradeResult.winner === "you" && (
                        <Badge className="mt-2 bg-green-500/20 text-green-400">WINNER</Badge>
                      )}
                    </div>
                    <div className={`text-center p-4 rounded-lg ${
                      tradeResult.winner === "them" ? "bg-green-900/30" : "bg-gray-900/30"
                    }`}>
                      <p className="text-sm text-gray-400 mb-1">Their Value</p>
                      <p className="text-3xl font-bold">{tradeResult.theirScore}</p>
                      {tradeResult.winner === "them" && (
                        <Badge className="mt-2 bg-green-500/20 text-green-400">WINNER</Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Fairness Meter */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Trade Fairness</span>
                      <span className="text-yellow-400">{tradeResult.fairnessScore}%</span>
                    </div>
                    <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                        style={{ width: `${tradeResult.fairnessScore}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Detailed Analysis */}
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-yellow-400" />
                    AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-2">Immediate Impact</p>
                      <p className="text-gray-300">{tradeResult.analysis.immediate}</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-2">Rest of Season</p>
                      <p className="text-gray-300">{tradeResult.analysis.restOfSeason}</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-2">Schedule Impact</p>
                      <p className="text-gray-300">{tradeResult.analysis.scheduleImpact}</p>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                      <p className="text-yellow-400 font-semibold mb-2">Injury Risk</p>
                      <p className="text-gray-300">{tradeResult.analysis.injuries}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Counter Offers */}
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-400" />
                    Better Counter Offers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tradeResult.alternativeTrades.map((alt: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{alt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              {/* League Vote Prediction */}
              <Card className="glass-premium border-yellow-500/30">
                <CardHeader>
                  <CardTitle>League Vote Prediction</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-400 font-semibold mb-2">{tradeResult.leagueVote.likely}</p>
                  <p className="text-gray-300">{tradeResult.leagueVote.concerns}</p>
                </CardContent>
              </Card>
            </motion.div>
          )}
          
          {/* Premium CTA */}
          {(!user || user.subscriptionTier === 'bronze') && (
            <Card className="glass-premium border-yellow-500/50 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 mt-8">
              <CardContent className="p-8 text-center">
                <Trophy className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Get Unlimited Trade Analysis</h3>
                <p className="text-gray-300 mb-6">
                  Gold members get unlimited trade analysis, trade finder AI, and automatic trade suggestions
                </p>
                <Button
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                  data-testid="button-upgrade-gold"
                >
                  Upgrade to Gold - Dominate Trades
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
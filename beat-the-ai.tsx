import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NavigationBar } from "@/components/NavigationBar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trophy, Brain, Zap, TrendingUp, Target, Users, Crown, Swords, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

interface Challenge {
  id: string;
  type: "lineup" | "trade" | "waiver";
  week: number;
  title: string;
  description: string;
  aiScore?: number;
  userScore?: number;
  deadline: string;
  participants: number;
  prize: string;
  difficulty: "easy" | "medium" | "hard";
}

export default function BeatTheAI() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [userPicks, setUserPicks] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock challenges data
  const challenges: Challenge[] = [
    {
      id: "1",
      type: "lineup",
      week: 15,
      title: "Week 15 Perfect Lineup Challenge",
      description: "Build the highest-scoring lineup for Week 15. Beat the AI's predictions to win!",
      aiScore: 142.5,
      deadline: "Sunday 1:00 PM EST",
      participants: 234,
      prize: "1 Month Gold Free",
      difficulty: "medium"
    },
    {
      id: "2",
      type: "trade",
      week: 15,
      title: "Trade Value Master",
      description: "Evaluate 5 trade scenarios. Get more correct than our AI to win!",
      deadline: "Friday 11:59 PM EST",
      participants: 156,
      prize: "NEXT PLAY Merch",
      difficulty: "hard"
    },
    {
      id: "3",
      type: "waiver",
      week: 16,
      title: "Waiver Wire Wizard",
      description: "Pick the top 3 waiver adds for next week. Beat the AI's picks!",
      deadline: "Tuesday 11:59 PM EST",
      participants: 412,
      prize: "Featured Winner Badge",
      difficulty: "easy"
    }
  ];

  const leaderboard = [
    { rank: 1, name: "ChampionMike", wins: 12, accuracy: "78%", streak: 5 },
    { rank: 2, name: "FantasyGuru22", wins: 10, accuracy: "75%", streak: 3 },
    { rank: 3, name: "GridironKing", wins: 9, accuracy: "72%", streak: 2 },
    { rank: 4, name: "TDMachine", wins: 8, accuracy: "71%", streak: 1 },
    { rank: 5, name: "WaiverHawk", wins: 7, accuracy: "69%", streak: 0 }
  ];

  const handleJoinChallenge = (challenge: Challenge) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to join challenges",
        variant: "destructive"
      });
      return;
    }

    setSelectedChallenge(challenge);
    toast({
      title: "Challenge Joined!",
      description: `You've entered the ${challenge.title}`,
    });
  };

  const handleSubmitPicks = () => {
    setIsSubmitting(true);
    
    setTimeout(() => {
      const userScore = Math.floor(Math.random() * 40) + 120;
      const aiScore = 142.5;
      const won = userScore > aiScore;
      
      toast({
        title: won ? "🎉 You Beat the AI!" : "The AI Wins This Round",
        description: won 
          ? `Your score: ${userScore} | AI score: ${aiScore}` 
          : `Your score: ${userScore} | AI score: ${aiScore}. Try again!`,
        variant: won ? "default" : "destructive"
      });
      
      setIsSubmitting(false);
      setSelectedChallenge(null);
    }, 2000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case "easy": return "bg-green-500/20 text-green-400";
      case "medium": return "bg-yellow-500/20 text-yellow-400";
      case "hard": return "bg-red-500/20 text-red-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <ParticleBackground />
      <NavigationBar />
      
      <div className="pt-24 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full mb-6">
              <Swords className="h-6 w-6 text-red-400" />
              <span className="text-red-400 font-bold text-lg">BEAT THE AI CHALLENGE</span>
            </div>
            
            <h1 className="font-bold font-bold text-5xl md:text-7xl mb-6 text-white">
              Think You're <span className="text-red-400">Smarter</span> Than AI?
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Compete against NEXT PLAY's championship AI in weekly challenges. 
              Win to earn free months, exclusive badges, and ultimate bragging rights!
            </p>
            
            <div className="flex gap-6 justify-center mb-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-yellow-400">92%</p>
                <p className="text-gray-400">AI Win Rate</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">8%</p>
                <p className="text-gray-400">Human Winners</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-400">$500+</p>
                <p className="text-gray-400">Prizes Weekly</p>
              </div>
            </div>
          </motion.div>

          {/* Active Challenges */}
          <Card className="glass-premium border-red-500/30 mb-8">
            <CardHeader>
              <CardTitle className="font-bold text-2xl flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Target className="h-6 w-6 text-red-400" />
                  Active Challenges
                </span>
                <Badge className="bg-red-500/20 text-red-400">
                  {challenges.length} Live Now
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges.map((challenge) => (
                  <Card key={challenge.id} className="glass-premium border-gray-700/50 hover:border-red-500/50 transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <Badge className={getDifficultyColor(challenge.difficulty)}>
                          {challenge.difficulty.toUpperCase()}
                        </Badge>
                        <Badge className="bg-gray-700/50">Week {challenge.week}</Badge>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-2">{challenge.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{challenge.description}</p>
                      
                      {challenge.aiScore && (
                        <div className="mb-4 p-3 bg-red-900/20 rounded-lg">
                          <p className="text-sm text-gray-400">AI Score to Beat</p>
                          <p className="text-2xl font-bold text-red-400">{challenge.aiScore}</p>
                        </div>
                      )}
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Deadline</span>
                          <span className="text-gray-300">{challenge.deadline}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Participants</span>
                          <span className="text-gray-300">{challenge.participants}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Prize</span>
                          <span className="text-yellow-400 font-semibold">{challenge.prize}</span>
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => handleJoinChallenge(challenge)}
                        className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                        data-testid={`button-join-${challenge.id}`}
                      >
                        Join Challenge
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card className="glass-premium border-yellow-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-yellow-400" />
                  Weekly Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((player) => (
                    <div 
                      key={player.rank}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        player.rank === 1 ? 'bg-yellow-900/20 border border-yellow-500/30' : 'bg-gray-900/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          player.rank === 1 ? 'bg-yellow-500 text-black' :
                          player.rank === 2 ? 'bg-gray-400 text-black' :
                          player.rank === 3 ? 'bg-orange-600 text-white' :
                          'bg-gray-700 text-gray-300'
                        }`}>
                          {player.rank}
                        </div>
                        <div>
                          <p className="font-semibold">{player.name}</p>
                          <p className="text-sm text-gray-400">{player.wins} wins</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-400">{player.accuracy}</p>
                        {player.streak > 0 && (
                          <p className="text-sm text-orange-400">🔥 {player.streak} streak</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Your Stats */}
            <Card className="glass-premium border-yellow-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-6 w-6 text-yellow-400" />
                  Your Challenge Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                {user ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-green-400">3</p>
                        <p className="text-sm text-gray-400">Challenges Won</p>
                      </div>
                      <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-red-400">12</p>
                        <p className="text-sm text-gray-400">Challenges Lost</p>
                      </div>
                      <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-yellow-400">20%</p>
                        <p className="text-sm text-gray-400">Win Rate</p>
                      </div>
                      <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-purple-400">#47</p>
                        <p className="text-sm text-gray-400">Global Rank</p>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-lg">
                      <p className="text-sm text-gray-400 mb-1">Next Milestone</p>
                      <p className="font-bold">Win 2 more challenges for Elite Badge</p>
                      <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: '60%' }} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400 mb-4">Login to track your stats</p>
                    <Button variant="outline" className="border-gray-600">
                      Sign In
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* How It Works */}
          <Card className="glass-premium border-yellow-500/30">
            <CardHeader>
              <CardTitle className="font-bold text-2xl text-center">
                How to Beat the AI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-red-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-red-400">1</span>
                  </div>
                  <h4 className="font-bold mb-1">Choose Challenge</h4>
                  <p className="text-sm text-gray-400">Pick from lineup, trade, or waiver challenges</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-red-400">2</span>
                  </div>
                  <h4 className="font-bold mb-1">Make Your Picks</h4>
                  <p className="text-sm text-gray-400">Submit your predictions before deadline</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-red-400">3</span>
                  </div>
                  <h4 className="font-bold mb-1">AI Competes</h4>
                  <p className="text-sm text-gray-400">Our AI makes its predictions independently</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-red-400">4</span>
                  </div>
                  <h4 className="font-bold mb-1">Winner Takes All</h4>
                  <p className="text-sm text-gray-400">Highest score wins prizes and glory</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
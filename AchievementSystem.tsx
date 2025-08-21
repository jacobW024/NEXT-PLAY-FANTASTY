import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Target, TrendingUp, Award, Crown, Zap, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  total: number;
  unlocked: boolean;
  rarity: "common" | "rare" | "epic" | "legendary";
  points: number;
}

export function AchievementSystem() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [showNewAchievement, setShowNewAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    // Initialize achievements
    const initialAchievements: Achievement[] = [
      {
        id: "first-win",
        name: "First Victory",
        description: "Win your first matchup",
        icon: <Trophy className="h-5 w-5" />,
        progress: user ? 1 : 0,
        total: 1,
        unlocked: !!user,
        rarity: "common",
        points: 10
      },
      {
        id: "perfect-lineup",
        name: "Perfect Lineup",
        description: "Set an optimal lineup with no bench points left",
        icon: <Star className="h-5 w-5" />,
        progress: 2,
        total: 5,
        unlocked: false,
        rarity: "rare",
        points: 25
      },
      {
        id: "trade-master",
        name: "Trade Master",
        description: "Complete 10 successful trades",
        icon: <Target className="h-5 w-5" />,
        progress: 7,
        total: 10,
        unlocked: false,
        rarity: "epic",
        points: 50
      },
      {
        id: "championship",
        name: "Champion",
        description: "Win a fantasy championship",
        icon: <Crown className="h-5 w-5" />,
        progress: 0,
        total: 1,
        unlocked: false,
        rarity: "legendary",
        points: 100
      },
      {
        id: "waiver-wizard",
        name: "Waiver Wire Wizard",
        description: "Pick up 5 players who score 20+ points that week",
        icon: <Zap className="h-5 w-5" />,
        progress: 3,
        total: 5,
        unlocked: false,
        rarity: "rare",
        points: 30
      },
      {
        id: "comeback-king",
        name: "Comeback King",
        description: "Win after being down 30+ points",
        icon: <TrendingUp className="h-5 w-5" />,
        progress: 0,
        total: 1,
        unlocked: false,
        rarity: "epic",
        points: 40
      },
      {
        id: "iron-manager",
        name: "Iron Manager",
        description: "Set lineup every week for a full season",
        icon: <Shield className="h-5 w-5" />,
        progress: 12,
        total: 17,
        unlocked: false,
        rarity: "rare",
        points: 35
      },
      {
        id: "beat-ai",
        name: "AI Slayer",
        description: "Beat the AI in 3 challenges",
        icon: <Award className="h-5 w-5" />,
        progress: 1,
        total: 3,
        unlocked: false,
        rarity: "epic",
        points: 45
      }
    ];

    setAchievements(initialAchievements);
    
    // Calculate total points
    const points = initialAchievements
      .filter(a => a.unlocked)
      .reduce((sum, a) => sum + a.points, 0);
    setTotalPoints(points);
    setLevel(Math.floor(points / 100) + 1);
  }, [user]);

  // Simulate unlocking an achievement
  useEffect(() => {
    const checkAchievements = () => {
      const updatedAchievements = achievements.map(achievement => {
        if (!achievement.unlocked && achievement.progress >= achievement.total) {
          setShowNewAchievement(achievement);
          toast({
            title: "🏆 Achievement Unlocked!",
            description: `${achievement.name} - +${achievement.points} points`,
          });
          return { ...achievement, unlocked: true };
        }
        return achievement;
      });
      
      setAchievements(updatedAchievements);
    };

    const interval = setInterval(checkAchievements, 10000);
    return () => clearInterval(interval);
  }, [achievements, toast]);

  const getRarityColor = (rarity: string) => {
    switch(rarity) {
      case "common": return "bg-gray-500/20 text-gray-400 border-gray-500/50";
      case "rare": return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      case "epic": return "bg-purple-500/20 text-purple-400 border-purple-500/50";
      case "legendary": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <>
      <Card className="glass-premium border-yellow-500/30 mb-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-400" />
              Achievement Progress
            </span>
            <div className="flex items-center gap-4">
              <Badge className="bg-purple-500/20 text-purple-400">
                Level {level}
              </Badge>
              <Badge className="bg-yellow-500/20 text-yellow-400">
                {totalPoints} Points
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Level Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Level {level}</span>
              <span className="text-gray-400">Level {level + 1}</span>
            </div>
            <Progress value={(totalPoints % 100)} className="h-3" />
            <p className="text-xs text-gray-500 mt-1">
              {totalPoints % 100}/100 points to next level
            </p>
          </div>

          {/* Achievement Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-lg border ${
                  achievement.unlocked 
                    ? getRarityColor(achievement.rarity)
                    : 'bg-gray-900/50 border-gray-800 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    achievement.unlocked 
                      ? getRarityColor(achievement.rarity).split(' ')[0]
                      : 'bg-gray-800'
                  }`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold">{achievement.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        +{achievement.points}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">{achievement.description}</p>
                    {!achievement.unlocked && (
                      <>
                        <Progress 
                          value={(achievement.progress / achievement.total) * 100} 
                          className="h-1.5 mb-1"
                        />
                        <p className="text-xs text-gray-500">
                          {achievement.progress}/{achievement.total}
                        </p>
                      </>
                    )}
                    {achievement.unlocked && (
                      <Badge className={getRarityColor(achievement.rarity).replace('border-', '')}>
                        {achievement.rarity.toUpperCase()}
                      </Badge>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Upcoming Rewards */}
          <div className="mt-6 p-4 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-lg">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-400" />
              Next Milestone Rewards
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Badge variant="outline">Level 5</Badge>
                <span className="text-gray-400">Custom Avatar Border</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">Level 10</Badge>
                <span className="text-gray-400">1 Month Silver Free</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">Level 20</Badge>
                <span className="text-gray-400">Exclusive Champion Badge</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* New Achievement Popup */}
      <AnimatePresence>
        {showNewAchievement && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-20 left-1/2 z-50 w-80"
            onAnimationComplete={() => {
              setTimeout(() => setShowNewAchievement(null), 3000);
            }}
          >
            <Card className="glass-premium border-yellow-500 shadow-2xl">
              <CardContent className="p-6 text-center">
                <Trophy className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="text-xl font-bold mb-1">Achievement Unlocked!</h3>
                <p className="text-lg text-yellow-400 mb-2">{showNewAchievement.name}</p>
                <p className="text-sm text-gray-400">{showNewAchievement.description}</p>
                <Badge className="mt-3 bg-yellow-500/20 text-yellow-400">
                  +{showNewAchievement.points} Points
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
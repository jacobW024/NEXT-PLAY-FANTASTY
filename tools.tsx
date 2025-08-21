import { useState } from "react";
import { NavigationBar } from "@/components/NavigationBar";
// import { ParticleBackground } from "@/components/ParticleBackground"; // Removed distracting animation
import { SmartNotifications } from "@/components/SmartNotifications";
import { TradeAnalyzer } from "@/components/TradeAnalyzer";
import { CustomScoringCalculator } from "@/components/CustomScoringCalculator";
import { LeagueImporter } from "@/components/LeagueImporter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { 
  Calculator, 
  Users, 
  Upload, 
  Bell, 
  Sparkles,
  Trophy,
  Lock,
  Crown
} from "lucide-react";

export default function Tools() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("notifications");

  const isPremium = user?.subscriptionTier !== 'bronze';
  const isGold = user?.subscriptionTier === 'gold';

  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      {/* <ParticleBackground /> Removed distracting animation */}
      <NavigationBar />
      
      <div className="pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h1 className="font-bold font-bold text-4xl md:text-5xl mb-4 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                  Championship Tools & Analytics
                </h1>
                <p className="text-xl text-yellow-400">
                  Advanced tools to dominate your fantasy league
                </p>
              </div>
              {user?.subscriptionTier === 'gold' && (
                <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-4 py-2">
                  <Crown className="h-4 w-4 mr-2" />
                  Gold Member Access
                </Badge>
              )}
            </div>
          </div>

          {/* Smart Notifications - Always visible at top */}
          <div className="mb-8">
            <SmartNotifications />
          </div>

          {/* Main Tools Section */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-3">
              <TabsTrigger value="notifications" className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">League Manager</span>
                <span className="sm:hidden">Manager</span>
              </TabsTrigger>
              <TabsTrigger value="trade" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Trade Analyzer</span>
                <span className="sm:hidden">Trade</span>
              </TabsTrigger>
              <TabsTrigger value="scoring" className="flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                <span className="hidden sm:inline">Scoring Calculator</span>
                <span className="sm:hidden">Scoring</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="notifications" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* League Importer */}
                <LeagueImporter />
                
                {/* Additional Tools Card */}
                <Card className="glass-premium border-oracle-primary/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-400" />
                      League Optimization Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                        <h4 className="font-semibold text-sm mb-2">Quick Tips</h4>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          <li>• Import your league to get personalized advice</li>
                          <li>• Use custom scoring to find hidden value</li>
                          <li>• Monitor notifications for real-time alerts</li>
                          <li>• Analyze trades before accepting</li>
                        </ul>
                      </div>
                      
                      {!isPremium && (
                        <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                            <Lock className="h-3 w-3" />
                            Premium Features
                          </h4>
                          <ul className="text-xs space-y-1 text-muted-foreground">
                            <li>• Real-time injury alerts</li>
                            <li>• AI trade recommendations</li>
                            <li>• Advanced scoring models</li>
                            <li>• Multi-league sync</li>
                          </ul>
                          <Button 
                            className="w-full mt-3 bg-yellow-500 text-black hover:bg-yellow-600"
                            onClick={() => window.location.href = '/pricing'}
                          >
                            Upgrade to Premium
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trade" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TradeAnalyzer />
                
                {/* Trade Tips Card */}
                <Card className="glass-premium border-oracle-primary/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-teal-400" />
                      AI Trade Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-teal-500/10 rounded-lg">
                        <h4 className="font-semibold text-sm mb-2">Market Trends</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span>Buy Low Target</span>
                            <span className="text-green-400">Calvin Ridley</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Sell High</span>
                            <span className="text-yellow-400">Tony Pollard</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Hold Strong</span>
                            <span className="text-blue-400">Justin Jefferson</span>
                          </div>
                        </div>
                      </div>

                      {isGold && (
                        <div className="p-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg border border-yellow-500/20">
                          <h4 className="font-semibold text-sm mb-2">Gold Exclusive</h4>
                          <p className="text-xs text-muted-foreground">
                            Your AI assistant is analyzing league-wide trade patterns and will suggest optimal trade packages based on your roster needs.
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="scoring" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CustomScoringCalculator />
                
                {/* Scoring Strategy Card */}
                <Card className="glass-premium border-oracle-primary/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5 text-purple-400" />
                      Scoring Strategy Guide
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="p-3 bg-purple-500/10 rounded-lg">
                          <h4 className="font-semibold text-sm mb-2">Format Impact</h4>
                          <div className="space-y-1 text-xs text-muted-foreground">
                            <div>• PPR: Target high-volume receivers</div>
                            <div>• Standard: Prioritize TD scorers</div>
                            <div>• Superflex: QB value increases 40%</div>
                            <div>• Best Ball: Stack boom/bust players</div>
                          </div>
                        </div>

                        <div className="p-3 bg-blue-500/10 rounded-lg">
                          <h4 className="font-semibold text-sm mb-2">Value Adjustments</h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <div className="font-semibold text-blue-400">PPR Risers</div>
                              <div className="text-muted-foreground">• Slot WRs +15%</div>
                              <div className="text-muted-foreground">• Pass-catch RBs +20%</div>
                            </div>
                            <div>
                              <div className="font-semibold text-red-400">PPR Fallers</div>
                              <div className="text-muted-foreground">• Deep threats -10%</div>
                              <div className="text-muted-foreground">• Goal-line RBs -15%</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Bottom CTA for non-premium users */}
          {!user && (
            <Card className="glass-premium border-yellow-500/30 mt-12">
              <CardContent className="p-8 text-center">
                <Trophy className="h-12 w-12 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-2xl font-bold mb-2">Unlock All Championship Tools</h3>
                <p className="text-yellow-400 mb-6">
                  Sign in to access personalized tools and win your league
                </p>
                <Button 
                  className="bg-yellow-500 text-black hover:bg-yellow-600"
                  onClick={() => window.location.href = '/auth'}
                >
                  Sign In for Full Access
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
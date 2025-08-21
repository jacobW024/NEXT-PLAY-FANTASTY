import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calculator, Save, RotateCcw, Trophy } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

interface ScoringSettings {
  // Passing
  passingYards: number;
  passingTD: number;
  interception: number;
  // Rushing
  rushingYards: number;
  rushingTD: number;
  // Receiving
  receptions: number;
  receivingYards: number;
  receivingTD: number;
  // Misc
  fumbleLost: number;
  twoPointConversion: number;
  // Bonuses
  bonus300PassYards: number;
  bonus100RushYards: number;
  bonus100RecYards: number;
}

const defaultSettings: { [key: string]: ScoringSettings } = {
  standard: {
    passingYards: 0.04,
    passingTD: 4,
    interception: -2,
    rushingYards: 0.1,
    rushingTD: 6,
    receptions: 0,
    receivingYards: 0.1,
    receivingTD: 6,
    fumbleLost: -2,
    twoPointConversion: 2,
    bonus300PassYards: 0,
    bonus100RushYards: 0,
    bonus100RecYards: 0
  },
  halfPPR: {
    passingYards: 0.04,
    passingTD: 4,
    interception: -2,
    rushingYards: 0.1,
    rushingTD: 6,
    receptions: 0.5,
    receivingYards: 0.1,
    receivingTD: 6,
    fumbleLost: -2,
    twoPointConversion: 2,
    bonus300PassYards: 0,
    bonus100RushYards: 0,
    bonus100RecYards: 0
  },
  ppr: {
    passingYards: 0.04,
    passingTD: 4,
    interception: -2,
    rushingYards: 0.1,
    rushingTD: 6,
    receptions: 1,
    receivingYards: 0.1,
    receivingTD: 6,
    fumbleLost: -2,
    twoPointConversion: 2,
    bonus300PassYards: 0,
    bonus100RushYards: 0,
    bonus100RecYards: 0
  },
  superflex: {
    passingYards: 0.04,
    passingTD: 6,
    interception: -2,
    rushingYards: 0.1,
    rushingTD: 6,
    receptions: 1,
    receivingYards: 0.1,
    receivingTD: 6,
    fumbleLost: -2,
    twoPointConversion: 2,
    bonus300PassYards: 3,
    bonus100RushYards: 3,
    bonus100RecYards: 3
  }
};

interface PlayerProjection {
  name: string;
  position: string;
  team: string;
  standardPoints: number;
  customPoints: number;
  difference: number;
  stats: {
    passYards?: number;
    passTD?: number;
    int?: number;
    rushYards?: number;
    rushTD?: number;
    rec?: number;
    recYards?: number;
    recTD?: number;
  };
}

export function CustomScoringCalculator() {
  const [settings, setSettings] = useState<ScoringSettings>(defaultSettings.halfPPR);
  const [savedSettings, setSavedSettings] = useState<ScoringSettings | null>(null);
  const { toast } = useToast();

  // Mock player projections
  const playerProjections: PlayerProjection[] = [
    {
      name: 'Josh Allen',
      position: 'QB',
      team: 'BUF',
      standardPoints: 22.5,
      customPoints: 0,
      difference: 0,
      stats: { passYards: 285, passTD: 2.5, int: 0.8, rushYards: 35, rushTD: 0.4 }
    },
    {
      name: 'Christian McCaffrey',
      position: 'RB',
      team: 'SF',
      standardPoints: 18.2,
      customPoints: 0,
      difference: 0,
      stats: { rushYards: 75, rushTD: 0.7, rec: 4.5, recYards: 35, recTD: 0.2 }
    },
    {
      name: 'Tyreek Hill',
      position: 'WR',
      team: 'MIA',
      standardPoints: 15.8,
      customPoints: 0,
      difference: 0,
      stats: { rec: 7.2, recYards: 95, recTD: 0.6 }
    },
    {
      name: 'Travis Kelce',
      position: 'TE',
      team: 'KC',
      standardPoints: 12.5,
      customPoints: 0,
      difference: 0,
      stats: { rec: 5.8, recYards: 68, recTD: 0.5 }
    },
    {
      name: 'Saquon Barkley',
      position: 'RB',
      team: 'PHI',
      standardPoints: 14.3,
      customPoints: 0,
      difference: 0,
      stats: { rushYards: 68, rushTD: 0.5, rec: 3.2, recYards: 28, recTD: 0.1 }
    }
  ];

  const calculatePoints = (player: PlayerProjection): number => {
    const stats = player.stats;
    let points = 0;

    // Passing
    if (stats.passYards) points += stats.passYards * settings.passingYards;
    if (stats.passTD) points += stats.passTD * settings.passingTD;
    if (stats.int) points += stats.int * settings.interception;

    // Rushing
    if (stats.rushYards) points += stats.rushYards * settings.rushingYards;
    if (stats.rushTD) points += stats.rushTD * settings.rushingTD;

    // Receiving
    if (stats.rec) points += stats.rec * settings.receptions;
    if (stats.recYards) points += stats.recYards * settings.receivingYards;
    if (stats.recTD) points += stats.recTD * settings.receivingTD;

    // Bonuses
    if (stats.passYards && stats.passYards >= 300) points += settings.bonus300PassYards;
    if (stats.rushYards && stats.rushYards >= 100) points += settings.bonus100RushYards;
    if (stats.recYards && stats.recYards >= 100) points += settings.bonus100RecYards;

    return parseFloat(points.toFixed(1));
  };

  const getProjectionsWithCustomScoring = () => {
    return playerProjections.map(player => ({
      ...player,
      customPoints: calculatePoints(player),
      difference: calculatePoints(player) - player.standardPoints
    })).sort((a, b) => b.customPoints - a.customPoints);
  };

  const projections = getProjectionsWithCustomScoring();

  const loadPreset = (preset: keyof typeof defaultSettings) => {
    setSettings(defaultSettings[preset]);
    const presetName = preset === 'halfPPR' ? 'Half PPR' : preset === 'ppr' ? 'PPR' : preset === 'superflex' ? 'Superflex' : 'Standard';
    toast({
      title: "Preset Loaded",
      description: `${presetName} scoring settings applied`,
    });
  };

  const saveSettings = () => {
    setSavedSettings(settings);
    localStorage.setItem('customScoringSettings', JSON.stringify(settings));
    toast({
      title: "Settings Saved",
      description: "Your custom scoring settings have been saved",
    });
  };

  const resetSettings = () => {
    setSettings(defaultSettings.halfPPR);
    toast({
      title: "Settings Reset",
      description: "Scoring settings reset to Half-PPR defaults",
    });
  };

  const updateSetting = (key: keyof ScoringSettings, value: string) => {
    const numValue = parseFloat(value) || 0;
    setSettings(prev => ({ ...prev, [key]: numValue }));
  };

  return (
    <Card className="bg-card border-card-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-teal-400" />
          Custom Scoring Calculator
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="settings" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="projections">Projections</TabsTrigger>
            <TabsTrigger value="presets">Presets</TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Passing Settings */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground">Passing</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="passYards" className="text-xs">Yards (per yard)</Label>
                    <Input
                      id="passYards"
                      type="number"
                      step="0.01"
                      value={settings.passingYards}
                      onChange={(e) => updateSetting('passingYards', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="passTD" className="text-xs">Touchdown</Label>
                    <Input
                      id="passTD"
                      type="number"
                      value={settings.passingTD}
                      onChange={(e) => updateSetting('passingTD', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="int" className="text-xs">Interception</Label>
                    <Input
                      id="int"
                      type="number"
                      value={settings.interception}
                      onChange={(e) => updateSetting('interception', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                </div>
              </div>

              {/* Rushing Settings */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground">Rushing</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="rushYards" className="text-xs">Yards (per yard)</Label>
                    <Input
                      id="rushYards"
                      type="number"
                      step="0.01"
                      value={settings.rushingYards}
                      onChange={(e) => updateSetting('rushingYards', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="rushTD" className="text-xs">Touchdown</Label>
                    <Input
                      id="rushTD"
                      type="number"
                      value={settings.rushingTD}
                      onChange={(e) => updateSetting('rushingTD', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                </div>
              </div>

              {/* Receiving Settings */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground">Receiving</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="rec" className="text-xs">Reception</Label>
                    <Input
                      id="rec"
                      type="number"
                      step="0.5"
                      value={settings.receptions}
                      onChange={(e) => updateSetting('receptions', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="recYards" className="text-xs">Yards (per yard)</Label>
                    <Input
                      id="recYards"
                      type="number"
                      step="0.01"
                      value={settings.receivingYards}
                      onChange={(e) => updateSetting('receivingYards', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="recTD" className="text-xs">Touchdown</Label>
                    <Input
                      id="recTD"
                      type="number"
                      value={settings.receivingTD}
                      onChange={(e) => updateSetting('receivingTD', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                </div>
              </div>

              {/* Bonus Settings */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground">Bonuses</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="b300" className="text-xs">300+ Pass Yards</Label>
                    <Input
                      id="b300"
                      type="number"
                      value={settings.bonus300PassYards}
                      onChange={(e) => updateSetting('bonus300PassYards', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="b100r" className="text-xs">100+ Rush Yards</Label>
                    <Input
                      id="b100r"
                      type="number"
                      value={settings.bonus100RushYards}
                      onChange={(e) => updateSetting('bonus100RushYards', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="b100rec" className="text-xs">100+ Rec Yards</Label>
                    <Input
                      id="b100rec"
                      type="number"
                      value={settings.bonus100RecYards}
                      onChange={(e) => updateSetting('bonus100RecYards', e.target.value)}
                      className="w-20 h-8"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={saveSettings} className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
              <Button onClick={resetSettings} variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="projections" className="space-y-4">
            <div className="text-sm text-muted-foreground mb-2">
              Player rankings based on your custom scoring
            </div>
            <div className="space-y-2">
              {projections.map((player, idx) => (
                <div key={player.name} className="flex items-center justify-between p-3 bg-surface rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-lg font-bold text-muted-foreground w-6">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{player.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {player.position}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {player.team}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Standard: {player.standardPoints} pts
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-yellow-400">{player.customPoints}</div>
                    <div className={`text-xs ${player.difference > 0 ? 'text-green-500' : player.difference < 0 ? 'text-red-500' : 'text-muted-foreground'}`}>
                      {player.difference > 0 ? '+' : ''}{player.difference.toFixed(1)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="presets" className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                onClick={() => loadPreset('standard')}
                className="h-auto p-4 flex-col"
              >
                <Trophy className="h-5 w-5 mb-2" />
                <div className="font-semibold">Standard</div>
                <div className="text-xs text-muted-foreground">No PPR</div>
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => loadPreset('halfPPR')}
                className="h-auto p-4 flex-col"
              >
                <Trophy className="h-5 w-5 mb-2" />
                <div className="font-semibold">Half PPR</div>
                <div className="text-xs text-muted-foreground">0.5 per reception</div>
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => loadPreset('ppr')}
                className="h-auto p-4 flex-col"
              >
                <Trophy className="h-5 w-5 mb-2" />
                <div className="font-semibold">Full PPR</div>
                <div className="text-xs text-muted-foreground">1.0 per reception</div>
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => loadPreset('superflex')}
                className="h-auto p-4 flex-col"
              >
                <Trophy className="h-5 w-5 mb-2" />
                <div className="font-semibold">Superflex</div>
                <div className="text-xs text-muted-foreground">QB Premium</div>
              </Button>
            </div>

            {savedSettings && (
              <div className="mt-4 p-4 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-lg border border-teal-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Your Saved Settings</div>
                    <div className="text-xs text-muted-foreground">
                      PPR: {savedSettings.receptions} | Pass TD: {savedSettings.passingTD}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setSettings(savedSettings)}
                  >
                    Load
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
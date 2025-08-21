import { SportsDataDashboard } from "@/components/SportsDataDashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Database, Zap, Target } from "lucide-react";

import { NavigationBar } from "@/components/NavigationBar";

export default function SportsDataPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-oracle-dark via-gray-900 to-black">
      <NavigationBar />
      <div className="container mx-auto px-4 py-12 space-y-12 mt-8">
        {/* Page Header */}
        <div className="text-center space-y-4 py-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-4 rounded-full">
              <Database className="h-12 w-12 text-black" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white">
            PROFESSIONAL NFL STATISTICS
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Access comprehensive NFL data including live standings, red zone performance, 
            and detailed player statistics powered by SportsData.io
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            <Badge className="bg-yellow-600 text-black px-4 py-2">
              <Activity className="h-4 w-4 mr-1" />
              Real-Time Data
            </Badge>
            <Badge className="bg-teal-600 text-white px-4 py-2">
              <Zap className="h-4 w-4 mr-1" />
              Professional API
            </Badge>
            <Badge className="bg-gray-600 text-white px-4 py-2">
              <Target className="h-4 w-4 mr-1" />
              Advanced Stats
            </Badge>
          </div>
        </div>

        {/* Feature Overview */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Activity className="h-5 w-5 mr-2 text-teal-400" />
                Live Standings
              </CardTitle>
              <CardDescription className="text-gray-300">
                Real-time NFL standings updated every 5 minutes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Conference rankings</li>
                <li>• Win/loss records</li>
                <li>• Point differentials</li>
                <li>• Division standings</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Target className="h-5 w-5 mr-2 text-yellow-400" />
                Red Zone Analytics
              </CardTitle>
              <CardDescription className="text-gray-300">
                Specialized statistics for red zone performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Inside 20-yard line stats</li>
                <li>• Inside 10-yard efficiency</li>
                <li>• Inside 5-yard performance</li>
                <li>• Touchdown conversion rates</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Database className="h-5 w-5 mr-2 text-gray-400" />
                Weekly Game Stats
              </CardTitle>
              <CardDescription className="text-gray-300">
                Detailed player performance by week
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Passing statistics</li>
                <li>• Rushing performance</li>
                <li>• Receiving metrics</li>
                <li>• Fantasy point calculations</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard */}
        <SportsDataDashboard />

        {/* Footer Info */}
        <div className="text-center space-y-2 py-8">
          <p className="text-sm text-gray-400">
            Data provided by SportsData.io • Updates every 5 minutes during game days
          </p>
          <p className="text-xs text-gray-500">
            Professional NFL statistics for fantasy analysis and research
          </p>
        </div>
      </div>
    </div>
  );
}
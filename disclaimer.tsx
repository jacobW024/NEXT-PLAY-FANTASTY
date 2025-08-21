import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#0b132b] to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto bg-gray-900/90 border-teal-400/20">
          <CardContent className="p-8">
            <h1 className="text-4xl font-bold text-yellow-400 mb-8">Legal Disclaimer</h1>

            <div className="space-y-6">
              <Alert className="border-red-400/50 bg-red-900/20">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <AlertTitle className="text-red-400">Age Restriction</AlertTitle>
                <AlertDescription className="text-gray-300">
                  <strong>You must be at least 18 years old to use this service.</strong> 
                  Fantasy sports and sports betting information are intended for adults only.
                </AlertDescription>
              </Alert>

              <Alert className="border-yellow-400/50 bg-yellow-900/20">
                <AlertTriangle className="h-4 w-4 text-yellow-400" />
                <AlertTitle className="text-yellow-400">Gambling Disclaimer</AlertTitle>
                <AlertDescription className="text-gray-300 space-y-2">
                  <p><strong>21+ TO GAMBLE IN MOST STATES</strong></p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Gambling involves risk. Please gamble responsibly.</li>
                    <li>Only gamble with money you can afford to lose.</li>
                    <li>If you or someone you know has a gambling problem, call <strong>1-800-GAMBLER</strong></li>
                    <li>State restrictions apply. Verify legality in your jurisdiction.</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <Card className="bg-gray-800/50 border-teal-400/30">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-teal-400 mb-4">Entertainment Purposes Only</h2>
                  <p className="text-gray-300 mb-4">
                    All predictions, analytics, and content provided by Next Play are for <strong>entertainment and informational purposes only</strong>. 
                    Our AI-powered predictions are based on statistical analysis and should not be considered as guaranteed outcomes or professional advice.
                  </p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Past performance does not guarantee future results</li>
                    <li>All predictions are opinions based on available data</li>
                    <li>Users are solely responsible for their fantasy sports and gambling decisions</li>
                    <li>We do not guarantee any specific outcomes or winnings</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-teal-400/30">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-teal-400 mb-4">Third-Party Content & Links</h2>
                  <div className="space-y-4 text-gray-300">
                    <div>
                      <h3 className="text-lg font-semibold text-yellow-400 mb-2">Streaming Links</h3>
                      <p>We only provide links to official, legitimate streaming sources including:</p>
                      <ul className="list-disc list-inside mt-2">
                        <li>YouTube (official channels)</li>
                        <li>Twitch (verified streamers)</li>
                        <li>NFL Network</li>
                        <li>ESPN</li>
                      </ul>
                      <p className="mt-2 text-sm italic">We do not host any streaming content. All links direct to third-party platforms.</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-yellow-400 mb-2">Affiliate Disclaimers</h3>
                      <p>This site contains affiliate links to licensed sportsbooks including DraftKings and FanDuel. 
                      We may receive compensation for referrals. These partnerships do not influence our predictions or content.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-teal-400/30">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-teal-400 mb-4">No Professional Advice</h2>
                  <p className="text-gray-300">
                    Next Play does not provide:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
                    <li>Financial advice or investment recommendations</li>
                    <li>Legal advice regarding gambling laws</li>
                    <li>Medical or psychological counseling</li>
                    <li>Guaranteed betting or fantasy sports strategies</li>
                  </ul>
                  <p className="text-gray-300 mt-4">
                    Always consult with appropriate professionals for advice specific to your situation.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-teal-400/30">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-teal-400 mb-4">Limitation of Liability</h2>
                  <p className="text-gray-300 mb-4">
                    To the fullest extent permitted by law:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Next Play is not liable for any losses resulting from fantasy sports or gambling activities</li>
                    <li>We are not responsible for decisions made based on our predictions or content</li>
                    <li>We do not guarantee the accuracy, completeness, or timeliness of information</li>
                    <li>Users assume all risks associated with using our service</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-teal-400/30">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-teal-400 mb-4">State & Regional Restrictions</h2>
                  <p className="text-gray-300 mb-4">
                    Fantasy sports and sports betting laws vary by jurisdiction. Users are responsible for complying with local laws.
                  </p>
                  <div className="bg-gray-900/50 rounded-lg p-4">
                    <p className="text-yellow-400 font-semibold mb-2">Potentially Restricted States:</p>
                    <ul className="list-disc list-inside text-gray-300 space-y-1">
                      <li>Fantasy Sports: WA, MT, ID, HI, NV</li>
                      <li>Sports Betting: Varies by state - check local regulations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-teal-400/30">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-teal-400 mb-4">Intellectual Property</h2>
                  <p className="text-gray-300">
                    NFL, NBA, MLB, NHL, and all team names, logos, and related indicia are trademarks of their respective organizations. 
                    Next Play is not affiliated with, endorsed by, or sponsored by any professional sports league or team.
                  </p>
                </CardContent>
              </Card>

              <Alert className="border-teal-400/50 bg-teal-900/20">
                <Info className="h-4 w-4 text-teal-400" />
                <AlertTitle className="text-teal-400">Contact Information</AlertTitle>
                <AlertDescription className="text-gray-300">
                  For questions about this disclaimer or our services, contact us at: nextplayfantasyai@gmail.com
                </AlertDescription>
              </Alert>

              <div className="text-center pt-6 border-t border-teal-400/20">
                <p className="text-sm text-gray-400">
                  By using Next Play, you acknowledge that you have read, understood, and agree to this disclaimer.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Last updated: January 11, 2025
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
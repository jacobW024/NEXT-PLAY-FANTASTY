import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#0b132b] to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto bg-gray-900/90 border-teal-400/20">
          <ScrollArea className="h-[80vh]">
            <CardContent className="p-8">
              <h1 className="text-4xl font-bold text-yellow-400 mb-2">Terms of Service</h1>
              <p className="text-gray-400 mb-8">Last updated: January 11, 2025</p>

              <div className="space-y-6 text-gray-300">
                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">1. Acceptance of Terms</h2>
                  <p>By accessing and using Next Play ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">2. Age Restriction</h2>
                  <p className="font-semibold text-yellow-400">You must be at least 18 years old to use this Service.</p>
                  <p>By using Next Play, you represent and warrant that you are at least 18 years of age. Fantasy sports and sports betting information are restricted to adults only.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">3. Fantasy Sports & Entertainment Purpose</h2>
                  <p>Next Play provides fantasy sports predictions, analytics, and information for <strong>entertainment purposes only</strong>. Our AI predictions and analytics are opinions and should not be considered guaranteed outcomes.</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>All predictions are based on statistical analysis and historical data</li>
                    <li>Past performance does not guarantee future results</li>
                    <li>Users are responsible for their own fantasy sports decisions</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">4. Gambling Disclaimer</h2>
                  <div className="bg-red-900/20 border border-red-400/50 rounded-lg p-4 mb-3">
                    <p className="font-bold text-yellow-400">⚠️ IMPORTANT GAMBLING NOTICE:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Gambling involves risk. Please gamble responsibly.</li>
                      <li>Only gamble with money you can afford to lose.</li>
                      <li>Must be 21+ to gamble in most states.</li>
                      <li>If you or someone you know has a gambling problem, call 1-800-GAMBLER.</li>
                    </ul>
                  </div>
                  <p>Next Play may display betting odds and affiliate links to licensed sportsbooks. These are provided for informational purposes only. We do not facilitate gambling transactions.</p>
                  <p className="mt-2">Users are responsible for verifying the legality of online gambling in their jurisdiction before participating.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">5. Third-Party Links & Streaming</h2>
                  <p>Our Service may contain links to third-party websites, streaming services, and content providers:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>We only link to official, legitimate streaming sources (YouTube, Twitch, NFL Network, ESPN)</li>
                    <li>We do not host or control third-party content</li>
                    <li>We are not responsible for the content, privacy policies, or practices of third-party sites</li>
                    <li>Users access third-party links at their own risk</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">6. Subscription Services</h2>
                  <p>Next Play offers tiered subscription plans:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Bronze (Free):</strong> Basic features with limited access</li>
                    <li><strong>Silver ($15/month):</strong> Enhanced features and AI predictions</li>
                    <li><strong>Gold ($20/month):</strong> Premium features including all AI tools and real-time updates</li>
                  </ul>
                  <p className="mt-2">Subscriptions automatically renew unless cancelled. You may cancel at any time through your account settings.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">7. User Accounts</h2>
                  <p>You are responsible for:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Maintaining the confidentiality of your account credentials</li>
                    <li>All activities that occur under your account</li>
                    <li>Providing accurate and current information</li>
                    <li>Notifying us immediately of any unauthorized use</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">8. Intellectual Property</h2>
                  <p>All content on Next Play, including text, graphics, logos, and software, is the property of Next Play or its licensors and is protected by copyright and trademark laws.</p>
                  <p className="mt-2">NFL, NBA, MLB, and other league names and team names are trademarks of their respective organizations. We are not affiliated with or endorsed by any professional sports league.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">9. Limitation of Liability</h2>
                  <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Next Play is provided "as is" without warranties of any kind</li>
                    <li>We are not liable for any losses resulting from fantasy sports or gambling decisions</li>
                    <li>We are not responsible for any indirect, incidental, or consequential damages</li>
                    <li>Our total liability shall not exceed the amount paid for your subscription</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">10. State Restrictions</h2>
                  <p>Fantasy sports and sports betting laws vary by state. Users in the following states may have restrictions:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Fantasy sports may be restricted in: WA, MT, ID, HI, NV</li>
                    <li>Sports betting affiliate content may be restricted based on local laws</li>
                    <li>Users are responsible for complying with their local laws</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">11. Modifications to Terms</h2>
                  <p>We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of the Service constitutes acceptance of the modified Terms.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">12. Contact Information</h2>
                  <p>For questions about these Terms of Service, please contact us at:</p>
                  <p className="mt-2">Email: nextplayfantasyai@gmail.com</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section className="bg-gray-800/50 rounded-lg p-4 mt-8">
                  <p className="text-sm text-gray-400">
                    By using Next Play, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. 
                    If you do not agree with any part of these terms, you must discontinue use of our Service immediately.
                  </p>
                </section>
              </div>
            </CardContent>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
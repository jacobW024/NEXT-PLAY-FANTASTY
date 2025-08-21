import { NavigationBar } from "@/components/NavigationBar";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Legal() {
  return (
    <div className="bg-black text-white font-inter overflow-x-hidden min-h-screen">
      <NavigationBar />
      
      <div className="pt-24 px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-8">
              <h1 className="text-2xl font-bold mb-6 text-gray-300">Legal Disclaimer & Terms of Use</h1>
              <p className="text-sm text-gray-500 mb-8">Last Updated: January 11, 2025</p>
              
              <ScrollArea className="h-[600px] pr-4">
                <div className="space-y-6 text-gray-400 text-sm">
                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">1. For Entertainment Purposes Only</h2>
                    <p className="mb-3">
                      All information, content, and materials provided on this website (including AI-generated predictions, odds, betting lines, fantasy sports advice, or links to third-party websites) are strictly for informational and entertainment purposes only.
                    </p>
                    <p className="mb-2"><strong>We are not:</strong></p>
                    <ul className="list-disc pl-6 mb-3">
                      <li>A sportsbook or gambling operator.</li>
                      <li>A daily fantasy sports (DFS) contest provider.</li>
                      <li>A facilitator of wagers, bets, entry fees, or prize pools.</li>
                    </ul>
                    <p className="mb-2"><strong>We do not:</strong></p>
                    <ul className="list-disc pl-6">
                      <li>Accept or process any form of payment for the purpose of participating in betting, gambling, or fantasy sports contests.</li>
                      <li>Create, organize, or administer any fantasy leagues or tournaments involving entry fees or prizes.</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">2. No Betting Services Provided</h2>
                    <p className="mb-3">
                      This site is not a gambling website and does not offer or facilitate any betting or wagering of any kind.
                    </p>
                    <p className="mb-2">Any betting odds, lines, or projections displayed are:</p>
                    <ul className="list-disc pl-6">
                      <li>Publicly available or algorithmically generated for informational purposes.</li>
                      <li>Not guarantees of outcome and carry no financial warranty.</li>
                      <li>Not intended to encourage gambling or participation in illegal betting activities.</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">3. Age Requirement</h2>
                    <p>
                      This website is intended for individuals 18 years of age or older (or 21+ in jurisdictions where required by law).
                      By accessing this website, you confirm that you meet the minimum legal age requirement for your location.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">4. State & Local Laws</h2>
                    <p>
                      It is the sole responsibility of the user to ensure compliance with applicable laws in their jurisdiction before acting on any information provided by this site.
                      We do not knowingly market to, solicit, or target residents of jurisdictions where online gambling or fantasy sports contests are prohibited.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">5. No Liability</h2>
                    <p className="mb-2">We make no guarantees, representations, or warranties regarding:</p>
                    <ul className="list-disc pl-6 mb-3">
                      <li>Accuracy of odds, projections, or predictions.</li>
                      <li>Outcomes of any sporting events or fantasy contests.</li>
                      <li>Financial gains or losses resulting from actions taken based on our content.</li>
                    </ul>
                    <p>
                      You acknowledge and agree that you use this site entirely at your own risk.
                      We shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of this website or reliance on its content.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">6. Third-Party Links</h2>
                    <p className="mb-3">
                      This site may provide links to external websites for your convenience.
                    </p>
                    <p className="mb-2">We are not responsible for:</p>
                    <ul className="list-disc pl-6">
                      <li>Content, accuracy, or policies of those third-party websites.</li>
                      <li>Any transactions or interactions you may have with those third parties.</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">7. Intellectual Property</h2>
                    <p>
                      All content, including AI-generated text, graphics, and software, is the property of Next Play Fantasy AI or its licensors and may not be copied, distributed, or reproduced without prior written consent.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">8. Changes to Terms</h2>
                    <p>
                      We reserve the right to modify these Terms at any time. Updated terms will be posted on this page with a new "Last Updated" date.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-semibold mb-3 text-gray-300">Acknowledgement</h2>
                    <p className="mb-2">By accessing or using this website, you acknowledge that:</p>
                    <ul className="list-disc pl-6 mb-6">
                      <li>You have read and understood these Terms.</li>
                      <li>You agree to be bound by them in their entirety.</li>
                      <li>You are solely responsible for ensuring compliance with your local laws.</li>
                    </ul>
                  </section>

                  <section className="pt-4 border-t border-gray-700">
                    <p className="text-xs text-gray-500">
                      Next Play Fantasy AI<br />
                      Contact: support@nextplayfantasyai.com
                    </p>
                  </section>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
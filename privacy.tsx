import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#0b132b] to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto bg-gray-900/90 border-teal-400/20">
          <ScrollArea className="h-[80vh]">
            <CardContent className="p-8">
              <h1 className="text-4xl font-bold text-yellow-400 mb-2">Privacy Policy</h1>
              <p className="text-gray-400 mb-8">Last updated: January 11, 2025</p>

              <div className="space-y-6 text-gray-300">
                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">1. Information We Collect</h2>
                  <p>We collect information you provide directly to us, including:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Account Information:</strong> Username, email address, password (encrypted), first and last name</li>
                    <li><strong>Subscription Information:</strong> Payment details (processed securely through Stripe/PayPal)</li>
                    <li><strong>Usage Data:</strong> Fantasy team selections, watchlist preferences, feature usage</li>
                    <li><strong>Communications:</strong> Support inquiries, feedback, survey responses</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">2. How We Use Your Information</h2>
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Provide and maintain our fantasy sports prediction services</li>
                    <li>Process subscriptions and payments</li>
                    <li>Send you updates about your account and subscription</li>
                    <li>Improve our AI predictions and analytics</li>
                    <li>Respond to your comments, questions, and requests</li>
                    <li>Send you technical notices and security alerts</li>
                    <li>Monitor and analyze trends, usage, and activities</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">3. Information Sharing</h2>
                  <p className="font-semibold text-yellow-400 mb-2">We do not sell, trade, or rent your personal information to third parties.</p>
                  <p>We may share your information in the following situations:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Service Providers:</strong> With vendors who help us provide our services (e.g., payment processors, hosting providers)</li>
                    <li><strong>Legal Requirements:</strong> If required by law or in response to valid legal requests</li>
                    <li><strong>Protection of Rights:</strong> To protect the rights, property, or safety of Next Play, our users, or others</li>
                    <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">4. Data Security</h2>
                  <p>We implement appropriate technical and organizational measures to protect your personal information, including:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Encryption of passwords using industry-standard methods</li>
                    <li>Secure HTTPS connections for all data transfers</li>
                    <li>Regular security audits and updates</li>
                    <li>Limited access to personal information by authorized personnel only</li>
                  </ul>
                  <p className="mt-2">However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">5. Cookies and Tracking Technologies</h2>
                  <p>We use cookies and similar tracking technologies to:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Keep you logged in to your account</li>
                    <li>Remember your preferences and settings</li>
                    <li>Analyze site traffic and usage patterns</li>
                    <li>Improve our services and user experience</li>
                  </ul>
                  <p className="mt-2">You can control cookies through your browser settings, but disabling cookies may limit your ability to use certain features.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">6. Third-Party Services</h2>
                  <p>Our Service may contain links to third-party websites and services. We are not responsible for the privacy practices of these third parties, including:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Sports data providers (NFL, ESPN, etc.)</li>
                    <li>Streaming platforms (YouTube, Twitch)</li>
                    <li>Affiliate partners (DraftKings, FanDuel)</li>
                    <li>Payment processors (Stripe, PayPal)</li>
                  </ul>
                  <p className="mt-2">We encourage you to review the privacy policies of any third-party services you visit.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">7. Your Rights and Choices</h2>
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong>Access:</strong> Request a copy of your personal information</li>
                    <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                    <li><strong>Deletion:</strong> Request deletion of your account and personal data</li>
                    <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                    <li><strong>Data Portability:</strong> Receive your data in a structured format</li>
                  </ul>
                  <p className="mt-2">To exercise these rights, contact us at support@nextplayfantasyai.com</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">8. Children's Privacy</h2>
                  <p className="font-semibold text-yellow-400">Our Service is not intended for users under 18 years of age.</p>
                  <p>We do not knowingly collect personal information from children under 18. If we become aware that we have collected personal information from a child under 18, we will take steps to delete such information.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">9. California Privacy Rights</h2>
                  <p>California residents have additional rights under the California Consumer Privacy Act (CCPA), including:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Right to know what personal information is collected</li>
                    <li>Right to know if personal information is sold or disclosed</li>
                    <li>Right to say no to the sale of personal information</li>
                    <li>Right to equal service and price</li>
                  </ul>
                  <p className="mt-2 font-semibold">We do not sell personal information.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">10. International Data Transfers</h2>
                  <p>Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws than your country.</p>
                  <p className="mt-2">By using our Service, you consent to the transfer of your information to the United States and other countries where we operate.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">11. Data Retention</h2>
                  <p>We retain your personal information for as long as necessary to:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Provide our services to you</li>
                    <li>Comply with legal obligations</li>
                    <li>Resolve disputes and enforce agreements</li>
                    <li>Improve our services and analytics</li>
                  </ul>
                  <p className="mt-2">When you delete your account, we will delete or anonymize your personal information within 30 days, except where retention is required by law.</p>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">12. Changes to Privacy Policy</h2>
                  <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Posting the new Privacy Policy on this page</li>
                    <li>Updating the "Last updated" date</li>
                    <li>Sending you an email notification (for material changes)</li>
                  </ul>
                </section>

                <Separator className="bg-teal-400/20" />

                <section>
                  <h2 className="text-2xl font-bold text-teal-400 mb-3">13. Contact Us</h2>
                  <p>If you have questions about this Privacy Policy or our privacy practices, contact us at:</p>
                  <div className="mt-2 space-y-1">
                    <p><strong>Email:</strong> nextplayfantasyai@gmail.com</p>
                    <p><strong>Website:</strong> nextplayfantasyai.com</p>
                  </div>
                </section>

                <Separator className="bg-teal-400/20" />

                <section className="bg-gray-800/50 rounded-lg p-4 mt-8">
                  <p className="text-sm text-gray-400">
                    Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use Next Play. 
                    By using our Service, you agree to the collection and use of information in accordance with this policy.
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
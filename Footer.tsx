import { Link } from "wouter";
import { Shield, AlertTriangle, FileText } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-teal-400/20 mt-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Simplified Legal Notice */}
        <div className="text-center text-xs text-gray-500 mb-6">
          <p className="mb-1">Not affiliated with the NFL, NBA, MLB, or NHL</p>
          <p>For entertainment purposes only • 18+ (21+ in some states) • If you have a gambling problem, call 1-800-GAMBLER</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="text-yellow-400 font-bold mb-4">NEXT PLAY</h3>
            <p className="text-gray-400 text-sm">
              AI-powered fantasy sports predictions to help you win your championship.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Not affiliated with NFL, NBA, MLB, or NHL
            </p>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-teal-400 font-semibold mb-3">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-teal-400 text-sm flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-teal-400 text-sm flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-gray-400 hover:text-teal-400 text-sm flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/legal" className="text-gray-500 hover:text-gray-400 text-xs">
                  Legal Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-teal-400 font-semibold mb-3">Support</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">
                Email: nextplayfantasyai@gmail.com
              </li>
              <li className="text-gray-400 text-sm">
                Response time: 24-48 hours
              </li>
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="text-teal-400 font-semibold mb-3">Compliance</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>✓ SSL Secured</li>
              <li>✓ GDPR Compliant</li>
              <li>✓ CCPA Compliant</li>
              <li>✓ Licensed Affiliates Only</li>
            </ul>
          </div>
        </div>

        <Separator className="bg-teal-400/20 mb-6" />

        {/* State Restrictions Notice */}
        <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
          <p className="text-xs text-gray-400 text-center">
            <strong className="text-yellow-400">State Restrictions:</strong> Fantasy sports may be restricted in WA, MT, ID, HI, NV. 
            Sports betting varies by state. Users must verify local laws. This service does not facilitate gambling transactions.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            © 2025 Next Play Fantasy AI. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Use of this site constitutes acceptance of our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </footer>
  );
}
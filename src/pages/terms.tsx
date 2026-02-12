import React from "react";
import { SEO } from "@/components/SEO";
import Link from "next/link";
import { Hash, FileText } from "lucide-react";

export default function TermsOfService() {
  return (
    <>
      <SEO 
        title="Terms of Service | ViralHashtagFinder"
        description="Read the terms and conditions for using ViralHashtagFinder's free hashtag and keyword generation service."
        url="https://viralhashtagfinder.com/terms"
      />
      
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container py-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Hash className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">ViralHashtagFinder</h1>
            </Link>
          </div>
        </header>

        <main className="container py-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Terms of Service</h1>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>

            <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using ViralHashtagFinder (the "Service"), you accept and agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Description of Service</h2>
                <p className="text-muted-foreground mb-4">
                  ViralHashtagFinder is a free web-based tool that provides:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Instagram hashtag generation</li>
                  <li>YouTube keyword and tag suggestions</li>
                  <li>Facebook hashtag recommendations</li>
                  <li>Auto-generated blog content for SEO purposes</li>
                  <li>Trending searches and keyword analytics</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. User Responsibilities</h2>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">3.1 Acceptable Use</h3>
                <p className="text-muted-foreground mb-4">
                  You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Attempt to gain unauthorized access to the Service or its systems</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Use automated tools to scrape or harvest data excessively</li>
                  <li>Transmit any malicious code, viruses, or harmful content</li>
                  <li>Impersonate any person or entity</li>
                  <li>Violate any applicable laws or regulations</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.2 Content You Provide</h3>
                <p className="text-muted-foreground">
                  You are solely responsible for any keywords, descriptions, or URLs you submit to the Service. You warrant that your submissions do not violate any third-party rights or applicable laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Intellectual Property</h2>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">4.1 Our Content</h3>
                <p className="text-muted-foreground mb-4">
                  The Service, including its design, functionality, code, and content (excluding user-generated content), is owned by ViralHashtagFinder and protected by intellectual property laws. You may not:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Copy, modify, or distribute our proprietary code or design</li>
                  <li>Reverse engineer or attempt to extract source code</li>
                  <li>Remove or alter any copyright or trademark notices</li>
                  <li>Create derivative works based on our Service</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">4.2 Generated Content</h3>
                <p className="text-muted-foreground">
                  Hashtags and keywords generated by the Service are provided for your use. However, we do not claim ownership of common hashtags or keywords. The blog content we generate is owned by ViralHashtagFinder.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. No Warranties and Disclaimers</h2>
                <p className="text-muted-foreground mb-4">
                  The Service is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, either express or implied, including but not limited to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Accuracy, reliability, or completeness of generated hashtags or keywords</li>
                  <li>Uninterrupted or error-free operation</li>
                  <li>Results or outcomes from using generated content</li>
                  <li>Fitness for a particular purpose</li>
                  <li>Non-infringement of third-party rights</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  We do not guarantee that the hashtags or keywords will improve your social media performance, increase engagement, or achieve any specific results.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Limitation of Liability</h2>
                <p className="text-muted-foreground mb-4">
                  To the maximum extent permitted by law, ViralHashtagFinder and its owners, employees, and affiliates shall not be liable for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Any indirect, incidental, special, or consequential damages</li>
                  <li>Loss of profits, revenue, data, or business opportunities</li>
                  <li>Damage to your reputation or brand</li>
                  <li>Costs of obtaining substitute services</li>
                  <li>Any damages arising from your use or inability to use the Service</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Our total liability to you for any claims shall not exceed $100 USD.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Indemnification</h2>
                <p className="text-muted-foreground">
                  You agree to indemnify and hold harmless ViralHashtagFinder, its owners, employees, and affiliates from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                  <li>Your use of the Service</li>
                  <li>Your violation of these Terms</li>
                  <li>Your violation of any third-party rights</li>
                  <li>Content you submit to the Service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Service Availability</h2>
                <p className="text-muted-foreground mb-4">
                  We strive to maintain high availability but do not guarantee uninterrupted access. We reserve the right to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Modify, suspend, or discontinue the Service at any time</li>
                  <li>Implement usage limits or restrictions</li>
                  <li>Remove or modify generated content</li>
                  <li>Block access for violations of these Terms</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Third-Party Platforms</h2>
                <p className="text-muted-foreground">
                  Our Service generates hashtags and keywords for use on third-party platforms (Instagram, YouTube, Facebook). We are not affiliated with these platforms. Their use of hashtags and keywords is subject to their own terms of service and policies. We are not responsible for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                  <li>Changes to third-party platform algorithms or policies</li>
                  <li>Penalties or restrictions imposed by these platforms</li>
                  <li>Performance of hashtags or keywords on these platforms</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Privacy</h2>
                <p className="text-muted-foreground">
                  Your use of the Service is also governed by our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>. Please review it to understand how we collect and use your information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of the Service after changes constitutes acceptance of the modified Terms. We encourage you to review these Terms periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Termination</h2>
                <p className="text-muted-foreground">
                  We may terminate or suspend your access to the Service immediately, without prior notice, for any reason, including but not limited to breach of these Terms. Upon termination, your right to use the Service will immediately cease.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">13. Governing Law</h2>
                <p className="text-muted-foreground">
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which ViralHashtagFinder operates, without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">14. Dispute Resolution</h2>
                <p className="text-muted-foreground">
                  Any disputes arising from these Terms or your use of the Service shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. You waive any right to a jury trial or to participate in a class action.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">15. Severability</h2>
                <p className="text-muted-foreground">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">16. Entire Agreement</h2>
                <p className="text-muted-foreground">
                  These Terms, together with our Privacy Policy, constitute the entire agreement between you and ViralHashtagFinder regarding the Service and supersede all prior agreements and understandings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">17. Contact Information</h2>
                <p className="text-muted-foreground mb-4">
                  If you have any questions about these Terms, please contact us at:
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-foreground font-medium">Email: legal@viralhashtagfinder.com</p>
                  <p className="text-muted-foreground mt-2">Website: viralhashtagfinder.com</p>
                </div>
              </section>

              <section className="border-t border-border pt-8 mt-8">
                <p className="text-sm text-muted-foreground">
                  By using ViralHashtagFinder, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
              </section>
            </div>
          </div>
        </main>

        <footer className="border-t border-border mt-20">
          <div className="container py-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-semibold text-foreground mb-3">ViralHashtagFinder</h3>
                <p className="text-sm text-muted-foreground">
                  Free hashtag generator for social media growth
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Tools</h4>
                <nav className="space-y-2" aria-label="Footer tools navigation">
                  <Link href="/instagram-hashtag-generator" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Instagram Generator
                  </Link>
                  <Link href="/youtube-keyword-generator" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    YouTube Keywords
                  </Link>
                  <Link href="/facebook-hashtag-generator" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Facebook Hashtags
                  </Link>
                </nav>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Resources</h4>
                <nav className="space-y-2" aria-label="Footer resources navigation">
                  <Link href="/trending" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Trending
                  </Link>
                </nav>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Legal</h4>
                <nav className="space-y-2" aria-label="Legal navigation">
                  <Link href="/privacy" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </nav>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} ViralHashtagFinder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
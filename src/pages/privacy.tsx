import React from "react";
import { SEO } from "@/components/SEO";
import Link from "next/link";
import { Hash, Shield } from "lucide-react";
import { Layout } from "@/components/Layout";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <SEO 
        title="Privacy Policy | ViralHashtagFinder"
        description="Learn how ViralHashtagFinder protects your privacy. We don't collect personal data or require registration."
        url="https://viralhashtagfinder.com/privacy"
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
              <Shield className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Privacy Policy</h1>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>

            <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
                <p className="text-muted-foreground">
                  ViralHashtagFinder ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you use our hashtag and keyword generation service at viralhashtagfinder.com (the "Service").
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">2.1 Information You Provide</h3>
                <p className="text-muted-foreground mb-4">
                  When you use our Service, you may provide:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Keywords or topics you enter for hashtag generation</li>
                  <li>Content descriptions you provide</li>
                  <li>YouTube URLs you submit for analysis</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.2 Automatically Collected Information</h3>
                <p className="text-muted-foreground mb-4">
                  We automatically collect certain information when you visit our Service:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Usage data (pages visited, features used, time spent)</li>
                  <li>Device information (browser type, operating system)</li>
                  <li>IP address and general location data</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Information</h2>
                <p className="text-muted-foreground mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Generate hashtags and keywords based on your inputs</li>
                  <li>Create and optimize blog content for search queries</li>
                  <li>Improve our Service and user experience</li>
                  <li>Analyze usage patterns and trends</li>
                  <li>Maintain and secure our Service</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Storage and Security</h2>
                <p className="text-muted-foreground mb-4">
                  We implement appropriate technical and organizational measures to protect your information:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Secure data transmission using HTTPS encryption</li>
                  <li>Regular security audits and updates</li>
                  <li>Limited access to personal information</li>
                  <li>Data retention only as long as necessary</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Cookies and Tracking</h2>
                <p className="text-muted-foreground mb-4">
                  We use cookies and similar technologies to enhance your experience:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Essential Cookies:</strong> Required for the Service to function properly</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how you use our Service</li>
                  <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  You can control cookies through your browser settings, but disabling certain cookies may affect functionality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Third-Party Services</h2>
                <p className="text-muted-foreground mb-4">
                  We may use third-party services for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Analytics and performance monitoring</li>
                  <li>Hosting and infrastructure</li>
                  <li>Content delivery networks (CDN)</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  These third parties have their own privacy policies and we encourage you to review them.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Data Sharing and Disclosure</h2>
                <p className="text-muted-foreground mb-4">
                  We do not sell your personal information. We may share information only in these circumstances:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations or court orders</li>
                  <li>To protect our rights, property, or safety</li>
                  <li>With service providers who assist in operating our Service</li>
                  <li>In connection with a business transfer or acquisition</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Your Rights and Choices</h2>
                <p className="text-muted-foreground mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Access the information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to processing of your information</li>
                  <li>Request data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Children's Privacy</h2>
                <p className="text-muted-foreground">
                  Our Service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. International Data Transfers</h2>
                <p className="text-muted-foreground">
                  Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Us</h2>
                <p className="text-muted-foreground mb-4">
                  If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-foreground font-medium">Email: privacy@viralhashtagfinder.com</p>
                  <p className="text-muted-foreground mt-2">Website: viralhashtagfinder.com</p>
                </div>
              </section>

              <section className="border-t border-border pt-8 mt-8">
                <p className="text-sm text-muted-foreground">
                  By using ViralHashtagFinder, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.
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
    </Layout>
  );
}
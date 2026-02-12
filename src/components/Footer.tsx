import React from "react";
import Link from "next/link";
import { Hash, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: "Instagram Hashtags", href: "/instagram-hashtag-generator" },
      { name: "YouTube Keywords", href: "/youtube-keyword-generator" },
      { name: "Facebook Hashtags", href: "/facebook-hashtag-generator" },
      { name: "Trending Hashtags", href: "/trending" }
    ],
    resources: [
      { name: "Blog", href: "/blog" },
      { name: "Author", href: "/author" },
      { name: "Sitemap", href: "/sitemap.xml" }
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" }
    ]
  };

  const socialLinks = [
    { name: "Twitter", href: "https://twitter.com/viralhashtagfinder", icon: Twitter },
    { name: "LinkedIn", href: "https://linkedin.com/company/viralhashtagfinder", icon: Linkedin },
    { name: "GitHub", href: "https://github.com/viralhashtagfinder", icon: Github }
  ];

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Hash className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">ViralHashtagFinder</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Generate viral hashtags and keywords for Instagram, YouTube, and Facebook. 
              Free SEO-optimized tools for content creators.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} ViralHashtagFinder. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Built for content creators who want to go viral
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
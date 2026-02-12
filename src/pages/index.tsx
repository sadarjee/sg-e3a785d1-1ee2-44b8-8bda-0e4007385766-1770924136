import React from "react";
import { SEO } from "@/components/SEO";
import Link from "next/link";
import { 
  Hash, 
  TrendingUp, 
  Zap, 
  Target, 
  Search,
  Youtube,
  Instagram,
  Facebook,
  Copy,
  Download,
  RefreshCw,
  BarChart3,
  Globe,
  Sparkles,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const tools = [
    {
      icon: Instagram,
      title: "Instagram Hashtag Generator",
      description: "Generate 20-30 optimized Instagram hashtags mixing broad reach and niche targeting for maximum engagement.",
      href: "/instagram-hashtag-generator",
      color: "from-pink-500 to-purple-600",
      features: ["Trending hashtags", "Niche targeting", "Engagement boost"]
    },
    {
      icon: Youtube,
      title: "YouTube Keyword Generator",
      description: "Discover long-tail keywords, SEO-focused title ideas, and optimized tags to rank your videos higher.",
      href: "/youtube-keyword-generator",
      color: "from-red-500 to-red-700",
      features: ["Long-tail keywords", "Title suggestions", "SEO tags"]
    },
    {
      icon: Facebook,
      title: "Facebook Hashtag Generator",
      description: "Create engagement-focused hashtags and keyword suggestions to boost your Facebook post visibility.",
      href: "/facebook-hashtag-generator",
      color: "from-blue-500 to-blue-700",
      features: ["Viral hashtags", "Engagement phrases", "Audience targeting"]
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "Instant Generation",
      description: "Get optimized hashtags and keywords in seconds. No signup required."
    },
    {
      icon: Target,
      title: "Platform-Specific",
      description: "Tailored strategies for Instagram, YouTube, and Facebook algorithms."
    },
    {
      icon: Copy,
      title: "One-Click Copy",
      description: "Copy all hashtags instantly or download them as a text file."
    },
    {
      icon: TrendingUp,
      title: "Trend-Based",
      description: "Stay current with trending topics and viral hashtag patterns."
    },
    {
      icon: BarChart3,
      title: "SEO Optimized",
      description: "Keywords designed to maximize reach and discoverability."
    },
    {
      icon: Globe,
      title: "100% Free",
      description: "All features available for free. No hidden costs or limits."
    }
  ];

  const benefits = [
    "Save hours of hashtag research",
    "Increase post engagement by up to 300%",
    "Reach wider audiences organically",
    "Stay ahead of trending topics",
    "No technical knowledge needed",
    "Works for businesses and creators"
  ];

  const stats = [
    { value: "10,000+", label: "Hashtags Generated" },
    { value: "5,000+", label: "Happy Users" },
    { value: "3", label: "Platforms Supported" },
    { value: "100%", label: "Free Forever" }
  ];

  return (
    <>
      <SEO
        title="ViralHashtagFinder - Free Instagram, YouTube & Facebook Hashtag Generator"
        description="Generate viral hashtags and keywords for Instagram, YouTube, and Facebook. Free AI-powered tool to boost your social media engagement and reach."
        url="https://viralhashtagfinder.com"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        {/* Header */}
        <header className="border-b border-slate-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                  <Hash className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  ViralHashtagFinder
                </span>
              </Link>
              
              <nav className="hidden md:flex items-center gap-6">
                <Link href="/trending" className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Trending
                </Link>
                <Link href="/instagram-hashtag-generator" className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Instagram
                </Link>
                <Link href="/youtube-keyword-generator" className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  YouTube
                </Link>
                <Link href="/facebook-hashtag-generator" className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Facebook
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Free AI-Powered Hashtag Generator</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-purple-800 to-pink-800 dark:from-white dark:via-purple-300 dark:to-pink-300 bg-clip-text text-transparent leading-tight">
              Go Viral with the Perfect Hashtags
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 mb-12 leading-relaxed">
              Generate platform-optimized hashtags and keywords for Instagram, YouTube, and Facebook. 
              Boost your reach, engagement, and grow your audience organically.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button asChild size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                <Link href="/instagram-hashtag-generator">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                <Link href="/trending">
                  View Trending
                  <TrendingUp className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section className="container mx-auto px-4 py-20 bg-white/50 dark:bg-gray-900/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                Choose Your Platform
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-400">
                Platform-specific hashtag strategies designed for maximum impact
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {tools.map((tool, index) => (
                <Card key={index} className="border-2 hover:border-purple-500 dark:hover:border-purple-400 transition-all duration-300 hover:shadow-2xl group">
                  <CardHeader>
                    <div className={`w-16 h-16 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <tool.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">{tool.title}</CardTitle>
                    <CardDescription className="text-base">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-6">
                      {tool.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-400">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button asChild className="w-full" size="lg">
                      <Link href={tool.href}>
                        Start Generating
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                Why Choose ViralHashtagFinder?
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-400">
                Everything you need to dominate social media
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="border hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="container mx-auto px-4 py-20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-3xl">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                Grow Your Social Media Presence
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-400">
                Join thousands of creators and businesses boosting their engagement
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-12">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-gray-300 font-medium">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                <Link href="/instagram-hashtag-generator">
                  Start Growing Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                How It Works
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-400">
                Get viral hashtags in 3 simple steps
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">
                    Choose Your Platform
                  </h3>
                  <p className="text-lg text-slate-600 dark:text-gray-400">
                    Select Instagram, YouTube, or Facebook based on where you want to grow your presence.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">
                    Enter Your Topic
                  </h3>
                  <p className="text-lg text-slate-600 dark:text-gray-400">
                    Type in your keyword, content description, or paste a YouTube URL for instant analysis.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">
                    Copy & Use
                  </h3>
                  <p className="text-lg text-slate-600 dark:text-gray-400">
                    Get optimized hashtags instantly. Copy with one click or download as a text file.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-12 md:p-16 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Go Viral?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Join thousands of creators using ViralHashtagFinder to boost their social media presence.
              100% free, no signup required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6 bg-white text-purple-600 hover:bg-gray-100">
                <Link href="/instagram-hashtag-generator">
                  Generate Hashtags Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white/10">
                <Link href="/trending">
                  Explore Trending
                  <TrendingUp className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                    <Hash className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    ViralHashtagFinder
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-gray-400">
                  Free AI-powered hashtag generator for Instagram, YouTube, and Facebook.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Tools</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/instagram-hashtag-generator" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Instagram Generator
                    </Link>
                  </li>
                  <li>
                    <Link href="/youtube-keyword-generator" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      YouTube Generator
                    </Link>
                  </li>
                  <li>
                    <Link href="/facebook-hashtag-generator" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Facebook Generator
                    </Link>
                  </li>
                  <li>
                    <Link href="/trending" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Trending Hashtags
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/blog/instagram-hashtags-for-business" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Hashtag Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/youtube-seo-keywords" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      SEO Tips
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/facebook-marketing-strategies" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Marketing Strategies
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4 text-slate-900 dark:text-white">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/privacy" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-gray-800 pt-8 text-center">
              <p className="text-sm text-slate-600 dark:text-gray-400">
                © 2026 ViralHashtagFinder. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
import { GetStaticProps } from "next";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useState } from "react";
import { Hash, Instagram, Youtube, Facebook, Copy, Download, Sparkles, TrendingUp, Zap, Target, BarChart3, CheckCircle2, ArrowRight, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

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
    <Layout>
      <SEO
        title="Free Instagram Hashtag Generator, YouTube Keywords & Facebook Tags | ViralHashtagFinder"
        description="Generate viral hashtags for Instagram, optimized keywords for YouTube, and engaging tags for Facebook. Free AI-powered tool for content creators."
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 py-20 sm:py-28">
          <div className="mx-auto max-w-4xl text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              <span>100% Free • No Login Required • AI-Powered</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Go Viral with the Right{" "}
              <span className="text-primary">Hashtags & Keywords</span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Generate optimized hashtags for Instagram, keywords for YouTube, and tags for Facebook in seconds
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link href="#generator">
                <Button size="lg" className="text-lg h-12 px-8">
                  <Zap className="mr-2 h-5 w-5" />
                  Start Generating Free
                </Button>
              </Link>
              <Link href="/blog">
                <Button size="lg" variant="outline" className="text-lg h-12 px-8">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Learn Best Practices
                </Button>
              </Link>
            </div>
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
    </Layout>
  );
}
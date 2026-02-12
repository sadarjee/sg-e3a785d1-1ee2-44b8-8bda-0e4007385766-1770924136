import React, { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Hash, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Platform } from "@/types";

interface TrendingItem {
  keyword: string;
  platform: Platform;
  count: number;
}

export default function TrendingPage() {
  const [trending, setTrending] = useState<TrendingItem[]>([]);

  useEffect(() => {
    const mockTrending: TrendingItem[] = [
      { keyword: "digital marketing", platform: "instagram", count: 1250 },
      { keyword: "fitness motivation", platform: "instagram", count: 980 },
      { keyword: "travel photography", platform: "instagram", count: 875 },
      { keyword: "food blogger", platform: "instagram", count: 760 },
      { keyword: "tech tutorial", platform: "youtube", count: 650 },
      { keyword: "gaming highlights", platform: "youtube", count: 590 },
      { keyword: "fashion style", platform: "facebook", count: 520 },
      { keyword: "business tips", platform: "facebook", count: 480 },
      { keyword: "beauty hacks", platform: "instagram", count: 450 },
      { keyword: "workout routine", platform: "youtube", count: 420 }
    ];
    setTrending(mockTrending);
  }, []);

  const platformColor = (platform: Platform) => {
    switch (platform) {
      case "instagram": return "bg-pink-500/10 text-pink-700 dark:text-pink-400 border-pink-500/20";
      case "youtube": return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20";
      case "facebook": return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20";
      default: return "bg-gray-500/10 text-gray-700 dark:text-gray-400";
    }
  };

  return (
    <>
      <SEO
        title="Trending Hashtags & Keywords | ViralHashtagFinder"
        description="Discover the most popular and trending hashtags for Instagram, YouTube keywords, and Facebook. See what's generating the most searches right now."
        url="https://viralhashtagfinder.com/trending"
      />

      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container py-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
              aria-label="Back to homepage"
            >
              <Hash className="w-4 h-4" />
              ViralHashtagFinder
            </Link>
          </div>
        </header>

        <main className="container py-12">
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Trending Now
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Most searched hashtags and keywords in the last 24 hours. Click any topic to generate optimized hashtags.
            </p>
          </section>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {trending.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className={platformColor(item.platform)}>
                      {item.platform}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {item.count} searches
                    </span>
                  </div>
                  <CardTitle className="capitalize">
                    {item.keyword}
                  </CardTitle>
                  <CardDescription>
                    Generate hashtags for {item.keyword}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={`/blog/${item.platform}-hashtags-for-${item.keyword.replace(/\s+/g, "-")}`}
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    aria-label={`View hashtags for ${item.keyword}`}
                  >
                    View Hashtags
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <section className="mt-16 max-w-4xl mx-auto">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle>Can't Find What You're Looking For?</CardTitle>
                <CardDescription>
                  Use our free generator to create custom hashtags for any keyword
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/">
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                    Generate Custom Hashtags
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </CardContent>
            </Card>
          </section>
        </main>

        <footer className="border-t border-border mt-20">
          <div className="container py-8">
            <div className="text-center text-sm text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} ViralHashtagFinder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
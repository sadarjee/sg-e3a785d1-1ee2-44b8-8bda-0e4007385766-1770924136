import React, { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, RefreshCw, Hash, Instagram, TrendingUp, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { GeneratedResult } from "@/types";

export default function InstagramHashtagGenerator() {
  const [keyword, setKeyword] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!keyword.trim() && !description.trim()) {
      toast({
        title: "Input Required",
        description: "Please provide a keyword or description",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: "instagram",
          keyword: keyword.trim(),
          description: description.trim()
        })
      });

      if (!response.ok) throw new Error("Generation failed");

      const data = await response.json();
      setResult(data);

      toast({
        title: "Success!",
        description: `Generated ${data.hashtags.length} Instagram hashtags`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate hashtags. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (!keyword.trim() && !description.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: "instagram",
          keyword: keyword.trim(),
          description: description.trim()
        })
      });

      if (!response.ok) throw new Error("Failed to regenerate hashtags");

      const data = await response.json();
      setResult(data);
      
      toast({
        title: "Refreshed!",
        description: "Generated new set of hashtags"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to regenerate hashtags. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Hashtags copied to clipboard"
    });
  };

  const downloadAsText = () => {
    if (!result) return;
    
    const content = result.hashtags.join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `instagram-hashtags-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Hashtags saved as text file"
    });
  };

  const popularCategories = [
    "Fashion & Style",
    "Fitness & Health",
    "Food & Cooking",
    "Travel & Adventure",
    "Photography",
    "Beauty & Makeup",
    "Business & Marketing",
    "Technology"
  ];

  return (
    <>
      <SEO 
        title="Free Instagram Hashtag Generator 2026 | Get 30 Viral Hashtags"
        description="Generate 30 optimized Instagram hashtags instantly. Free AI-powered tool for maximum reach, engagement, and follower growth. Copy or download in seconds."
        url="https://viralhashtagfinder.com/instagram-hashtag-generator"
      />
      
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container py-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Hash className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">ViralHashtagFinder</h1>
              </Link>
              <nav className="hidden md:flex gap-6" aria-label="Main navigation">
                <Link href="/youtube-keyword-generator" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  YouTube
                </Link>
                <Link href="/facebook-hashtag-generator" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Facebook
                </Link>
                <Link href="/trending" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Trending
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="container py-12">
          <section className="text-center mb-12" aria-labelledby="hero-heading">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Instagram className="w-12 h-12 text-pink-600" />
              <h2 id="hero-heading" className="text-4xl md:text-5xl font-bold text-foreground">
                Instagram Hashtag Generator
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
              Generate 30 viral Instagram hashtags in seconds. Free AI-powered tool for maximum reach and engagement.
            </p>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Mix of trending, niche, and broad hashtags optimized for the Instagram algorithm
            </p>
          </section>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            <Card>
              <CardHeader>
                <CardTitle>Generate Instagram Hashtags</CardTitle>
                <CardDescription>
                  Enter your topic or content description to get optimized hashtags
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="keyword-input">Keyword or Topic</Label>
                  <Input
                    id="keyword-input"
                    placeholder="e.g., digital marketing, fashion, fitness"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    aria-describedby="keyword-help"
                  />
                  <p id="keyword-help" className="text-sm text-muted-foreground">
                    Enter your main topic or niche
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description-input">Post Description (Optional)</Label>
                  <Textarea
                    id="description-input"
                    placeholder="Describe your Instagram post content..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    aria-describedby="description-help"
                  />
                  <p id="description-help" className="text-sm text-muted-foreground">
                    More details = better hashtag recommendations
                  </p>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="w-full"
                  size="lg"
                  aria-label="Generate Instagram hashtags"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Instagram className="mr-2 h-4 w-4" />
                      Generate Hashtags
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Instagram Hashtags</CardTitle>
                <CardDescription>
                  Copy all hashtags or download as text file
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!result ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Hash className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Generate hashtags to see results here</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(result.hashtags.join(" "))}
                        aria-label="Copy all hashtags to clipboard"
                      >
                        <Copy className="mr-2 h-4 w-4" />
                        Copy All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadAsText}
                        aria-label="Download hashtags as text file"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRegenerate}
                        aria-label="Regenerate hashtags"
                      >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold mb-3 text-foreground">
                        {result.hashtags.length} Instagram Hashtags
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {result.hashtags.map((tag, index) => (
                          <Badge 
                            key={index} 
                            variant="secondary"
                            className="cursor-pointer hover:bg-secondary/80 transition-colors"
                            onClick={() => copyToClipboard(tag)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                copyToClipboard(tag);
                              }
                            }}
                            aria-label={`Copy hashtag ${tag}`}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <section className="max-w-4xl mx-auto mb-16" aria-labelledby="how-it-works">
            <h2 id="how-it-works" className="text-3xl font-bold text-foreground mb-8 text-center">
              How to Use Instagram Hashtags Effectively
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Mix Hashtag Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use a combination of popular (1M+ posts), medium (100K-1M), and niche (under 100K) hashtags for best reach.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Use All 30 Hashtags</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Instagram allows 30 hashtags per post. Use all of them to maximize your content's discoverability.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Post in First Comment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Keep your caption clean by posting hashtags in the first comment within seconds of posting.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Avoid Banned Hashtags</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Check if hashtags are shadowbanned before using them. Our generator filters out known banned tags.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="categories-heading">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 id="categories-heading" className="text-2xl font-bold text-foreground">
                Popular Instagram Categories
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularCategories.map((category, index) => (
                <Link 
                  key={index}
                  href={`/blog/instagram-hashtags-for-${category.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                  className="block p-4 border border-border rounded-lg hover:border-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={`View Instagram hashtags for ${category}`}
                >
                  <p className="font-medium text-foreground">{category}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                    View hashtags
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="max-w-4xl mx-auto" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-3xl font-bold text-foreground mb-8 text-center">
              Instagram Hashtag FAQ
            </h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">How many hashtags should I use on Instagram?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use all 30 hashtags allowed by Instagram for maximum reach. Research shows posts with 20-30 hashtags get the most engagement and reach.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Can I use the same hashtags on every post?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    It's better to vary your hashtags. Reuse 10-15 core hashtags and rotate the rest to avoid being flagged as spam by Instagram's algorithm.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Where should I put hashtags on Instagram?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    You can add hashtags in your caption or first comment. Many users prefer the first comment to keep captions clean, but both methods work equally well for reach.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">What are shadowbanned hashtags?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Shadowbanned hashtags are tags that Instagram has restricted due to spam or inappropriate content. Using them can limit your post's reach. Our generator avoids these tags.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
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
                  <Link href="/blog" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Blog
                  </Link>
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
import React, { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, RefreshCw, Facebook, TrendingUp, ArrowRight, Hash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { GeneratedResult } from "@/types";

export default function FacebookHashtagGenerator() {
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
          platform: "facebook",
          keyword: keyword.trim(),
          description: description.trim()
        })
      });

      if (!response.ok) throw new Error("Generation failed");

      const data = await response.json();
      setResult(data);

      toast({
        title: "Success!",
        description: `Generated ${data.hashtags.length} Facebook hashtags`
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
          platform: "facebook",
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
    a.download = `facebook-hashtags-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Hashtags saved as text file"
    });
  };

  const popularCategories = [
    "Business & Marketing",
    "News & Media",
    "Community Groups",
    "Events & Celebrations",
    "Nonprofit & Charity",
    "Local Business",
    "Health & Wellness",
    "Education"
  ];

  return (
    <>
      <SEO 
        title="Free Facebook Hashtag Generator 2026 | Boost Engagement"
        description="Generate engagement-focused Facebook hashtags instantly. Free AI tool to increase reach, likes, and shares on your Facebook posts."
        url="https://viralhashtagfinder.com/facebook-hashtag-generator"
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
                <Link href="/instagram-hashtag-generator" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Instagram
                </Link>
                <Link href="/youtube-keyword-generator" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  YouTube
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
              <Facebook className="w-12 h-12 text-blue-600" />
              <h2 id="hero-heading" className="text-4xl md:text-5xl font-bold text-foreground">
                Facebook Hashtag Generator
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
              Generate engagement-focused Facebook hashtags. Increase reach, likes, and shares on your posts.
            </p>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Community-building hashtags optimized for Facebook's algorithm
            </p>
          </section>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            <Card>
              <CardHeader>
                <CardTitle>Generate Facebook Hashtags</CardTitle>
                <CardDescription>
                  Enter your topic or content to get relevant hashtags
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="keyword-input">Topic or Keyword</Label>
                  <Input
                    id="keyword-input"
                    placeholder="e.g., small business, community event"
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
                    placeholder="Describe your Facebook post content..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    aria-describedby="description-help"
                  />
                  <p id="description-help" className="text-sm text-muted-foreground">
                    More details = better hashtag suggestions
                  </p>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="w-full"
                  size="lg"
                  aria-label="Generate Facebook hashtags"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Facebook className="mr-2 h-4 w-4" />
                      Generate Hashtags
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Facebook Hashtags</CardTitle>
                <CardDescription>
                  Copy hashtags or download as text file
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

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold mb-3 text-foreground">
                          Facebook Hashtags ({result.hashtags.length})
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

                      {result.keywords.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold mb-3 text-foreground">
                            Keyword Suggestions
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {result.keywords.map((kw, index) => (
                              <Badge 
                                key={index} 
                                variant="outline"
                                className="cursor-pointer hover:bg-accent transition-colors"
                                onClick={() => copyToClipboard(kw)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    copyToClipboard(kw);
                                  }
                                }}
                                aria-label={`Copy keyword ${kw}`}
                              >
                                {kw}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <section className="max-w-4xl mx-auto mb-16" aria-labelledby="how-it-works">
            <h2 id="how-it-works" className="text-3xl font-bold text-foreground mb-8 text-center">
              How to Use Facebook Hashtags Effectively
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Use 3-5 Hashtags Maximum</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Facebook works best with fewer, highly relevant hashtags. Focus on quality over quantity for maximum engagement.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Target Your Community</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use hashtags that connect with your specific audience and local community for better engagement and reach.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Mix Broad and Specific Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Combine popular hashtags with niche-specific ones to reach both large audiences and targeted groups.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Track Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Monitor which hashtags drive the most engagement and adjust your strategy based on performance data.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="categories-heading">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 id="categories-heading" className="text-2xl font-bold text-foreground">
                Popular Facebook Categories
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularCategories.map((category, index) => (
                <Link 
                  key={index}
                  href={`/blog/facebook-hashtags-for-${category.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                  className="block p-4 border border-border rounded-lg hover:border-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={`View Facebook hashtags for ${category}`}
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
              Facebook Hashtag FAQ
            </h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">How many hashtags should I use on Facebook?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use 3-5 highly relevant hashtags. Facebook's algorithm favors quality over quantity, so focus on hashtags that truly match your content.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Do hashtags work on Facebook?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes, but they work differently than on Instagram. Use them strategically to categorize content and make it discoverable to interested users.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Should I use hashtags in Facebook Groups?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Hashtags can help organize content within groups. Check group rules first, and use relevant tags to make your posts easier to find.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">What's the difference between Facebook and Instagram hashtags?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Facebook works best with fewer, more targeted hashtags (3-5), while Instagram allows up to 30. Facebook prioritizes content quality and relevance over hashtag quantity.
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
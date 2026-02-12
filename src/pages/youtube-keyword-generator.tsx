import React, { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, RefreshCw, Youtube, TrendingUp, ArrowRight, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { GeneratedResult } from "@/types";

export default function YouTubeKeywordGenerator() {
  const [keyword, setKeyword] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    const inputValue = keyword.trim() || youtubeUrl.trim();
    
    if (!inputValue) {
      toast({
        title: "Input Required",
        description: "Please enter a keyword or YouTube URL",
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
          keyword: inputValue,
          platform: "youtube",
          youtubeUrl: youtubeUrl.trim() || undefined,
          description: description.trim()
        })
      });

      if (!response.ok) throw new Error("Failed to generate keywords");

      const data = await response.json();
      setResult(data);
      
      toast({
        title: "Success!",
        description: `Generated ${data.keywords.length} YouTube keywords`
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to generate keywords. Please try again.",
        variant: "destructive"
      });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    const inputValue = keyword.trim() || youtubeUrl.trim();
    
    if (!inputValue) return;
    
    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keyword: inputValue,
          platform: "youtube",
          youtubeUrl: youtubeUrl.trim() || undefined,
          description: description.trim()
        })
      });

      if (!response.ok) throw new Error("Failed to generate keywords");

      const data = await response.json();
      setResult(data);
      
      toast({
        title: "Refreshed!",
        description: "Generated new set of keywords"
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to regenerate keywords. Please try again.",
        variant: "destructive"
      });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Keywords copied to clipboard"
    });
  };

  const downloadAsText = () => {
    if (!result) return;
    
    const content = result.keywords.join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `youtube-keywords-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Keywords saved as text file"
    });
  };

  const popularCategories = [
    "Gaming",
    "Tech Reviews",
    "Cooking Tutorials",
    "Fitness & Health",
    "Education",
    "Entertainment",
    "Business & Finance",
    "DIY & Crafts"
  ];

  return (
    <>
      <SEO 
        title="Free YouTube Keyword Generator 2026 | SEO Tags & Title Ideas"
        description="Generate SEO-optimized YouTube keywords, tags, and video title ideas. Free AI-powered tool to boost video rankings and increase views."
        url="https://viralhashtagfinder.com/youtube-keyword-generator"
      />
      
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container py-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Youtube className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">ViralHashtagFinder</h1>
              </Link>
              <nav className="hidden md:flex gap-6" aria-label="Main navigation">
                <Link href="/instagram-hashtag-generator" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Instagram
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
              <Youtube className="w-12 h-12 text-red-600" />
              <h2 id="hero-heading" className="text-4xl md:text-5xl font-bold text-foreground">
                YouTube Keyword Generator
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
              Generate SEO-optimized keywords and tags for your YouTube videos. Boost rankings and get more views.
            </p>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Long-tail keywords, video tags, and title suggestions powered by AI
            </p>
          </section>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            <Card>
              <CardHeader>
                <CardTitle>Generate YouTube Keywords</CardTitle>
                <CardDescription>
                  Enter your video topic or analyze an existing video URL
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="keyword-input">Video Topic or Keyword</Label>
                  <Input
                    id="keyword-input"
                    placeholder="e.g., how to edit videos, cooking tutorial"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    aria-describedby="keyword-help"
                  />
                  <p id="keyword-help" className="text-sm text-muted-foreground">
                    Enter your main video topic or niche
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="youtube-url">YouTube Video URL (Optional)</Label>
                  <Input
                    id="youtube-url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    aria-describedby="url-help"
                  />
                  <p id="url-help" className="text-sm text-muted-foreground">
                    Analyze an existing video for keyword ideas
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description-input">Video Description (Optional)</Label>
                  <Textarea
                    id="description-input"
                    placeholder="Describe your video content..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    aria-describedby="description-help"
                  />
                  <p id="description-help" className="text-sm text-muted-foreground">
                    More details = better keyword recommendations
                  </p>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="w-full"
                  size="lg"
                  aria-label="Generate YouTube keywords"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Generate Keywords
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your YouTube Keywords</CardTitle>
                <CardDescription>
                  Copy keywords or download for use in your videos
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!result ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Youtube className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Generate keywords to see results here</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(result.keywords.join(", "))}
                        aria-label="Copy all keywords to clipboard"
                      >
                        <Copy className="mr-2 h-4 w-4" />
                        Copy All
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadAsText}
                        aria-label="Download keywords as text file"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRegenerate}
                        aria-label="Regenerate keywords"
                      >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Refresh
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold mb-3 text-foreground">
                          SEO Keywords ({result.keywords.length})
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {result.keywords.map((kw, index) => (
                            <Badge 
                              key={index} 
                              variant="secondary"
                              className="cursor-pointer hover:bg-secondary/80 transition-colors"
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

                      {result.hashtags.length > 0 && (
                        <div>
                          <h3 className="text-sm font-semibold mb-3 text-foreground">
                            Video Tags ({result.hashtags.length})
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {result.hashtags.map((tag, index) => (
                              <Badge 
                                key={index} 
                                variant="outline"
                                className="cursor-pointer hover:bg-accent transition-colors"
                                onClick={() => copyToClipboard(tag)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    copyToClipboard(tag);
                                  }
                                }}
                                aria-label={`Copy tag ${tag}`}
                              >
                                {tag}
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
              How to Optimize YouTube Videos for SEO
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Use Long-Tail Keywords</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Target specific search queries with 3-5 word phrases. They have less competition and higher conversion rates.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Optimize Video Title</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Include your primary keyword in the first 60 characters of your title for maximum search visibility.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Write Detailed Descriptions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use keywords naturally in your description. Include timestamps, links, and comprehensive details about your video.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Add Relevant Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use 10-15 relevant tags including your main keyword, variations, and related topics to help YouTube understand your content.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="categories-heading">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 id="categories-heading" className="text-2xl font-bold text-foreground">
                Popular YouTube Categories
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularCategories.map((category, index) => (
                <Link 
                  key={index}
                  href={`/blog/youtube-hashtags-for-${category.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                  className="block p-4 border border-border rounded-lg hover:border-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={`View YouTube keywords for ${category}`}
                >
                  <p className="font-medium text-foreground">{category}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                    View keywords
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="max-w-4xl mx-auto" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-3xl font-bold text-foreground mb-8 text-center">
              YouTube SEO FAQ
            </h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">How many tags should I use on YouTube?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use 10-15 highly relevant tags. Focus on quality over quantity. Include your main keyword, variations, and related topics.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">What are long-tail keywords?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Long-tail keywords are specific 3-5 word search phrases. They have lower search volume but higher conversion rates and less competition.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">How important is the video title for SEO?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Extremely important. Your title is the first thing YouTube's algorithm reads. Include your primary keyword in the first 60 characters for best results.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Should I use competitor keywords?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes, analyzing successful videos in your niche helps identify effective keywords. Our tool helps you discover what's working for similar content.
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
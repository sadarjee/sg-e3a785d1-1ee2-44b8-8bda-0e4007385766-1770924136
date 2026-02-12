import React, { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, RefreshCw, TrendingUp, Hash, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

type Platform = "instagram" | "youtube" | "facebook";

interface GeneratedResult {
  platform: Platform;
  hashtags: string[];
  keywords: string[];
  suggestions: string[];
}

export default function Home() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [keyword, setKeyword] = useState("");
  const [description, setDescription] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!keyword && !description && !youtubeUrl) {
      toast({
        title: "Input Required",
        description: "Please provide a keyword, description, or YouTube URL",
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
          platform,
          keyword,
          description,
          youtubeUrl
        })
      });

      if (!response.ok) throw new Error("Generation failed");

      const data = await response.json();
      setResult(data);

      toast({
        title: "Success!",
        description: `Generated ${data.hashtags.length} hashtags for ${platform}`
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
    a.download = `${platform}-hashtags-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Hashtags saved as text file"
    });
  };

  return (
    <>
      <SEO 
        title="Viral Hashtag Finder - Free Instagram, YouTube & Facebook Hashtag Generator"
        description="Generate viral hashtags for Instagram, YouTube keywords, and Facebook hashtags instantly. Free AI-powered hashtag generator for maximum reach and engagement."
        url="https://viralhashtagfinder.com"
      />
      
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Hash className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">ViralHashtagFinder</h1>
              </div>
              <nav className="hidden md:flex gap-6" aria-label="Main navigation">
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Blog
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
            <h2 id="hero-heading" className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Generate Viral Hashtags in Seconds
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Free AI-powered hashtag generator for Instagram, YouTube keywords, and Facebook. 
              Boost your reach with optimized, platform-specific hashtags.
            </p>
          </section>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Generate Hashtags</CardTitle>
                <CardDescription>
                  Choose your platform and enter your content details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Tabs value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="instagram" aria-label="Instagram platform">
                      Instagram
                    </TabsTrigger>
                    <TabsTrigger value="youtube" aria-label="YouTube platform">
                      YouTube
                    </TabsTrigger>
                    <TabsTrigger value="facebook" aria-label="Facebook platform">
                      Facebook
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="instagram" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="keyword-input">Keyword or Topic</Label>
                      <Input
                        id="keyword-input"
                        placeholder="e.g., digital marketing"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        aria-describedby="keyword-help"
                      />
                      <p id="keyword-help" className="text-sm text-muted-foreground">
                        Enter a keyword to generate relevant Instagram hashtags
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="youtube" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="youtube-keyword">Video Topic or Keyword</Label>
                      <Input
                        id="youtube-keyword"
                        placeholder="e.g., cooking tutorial"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        aria-describedby="youtube-keyword-help"
                      />
                      <p id="youtube-keyword-help" className="text-sm text-muted-foreground">
                        Get SEO-optimized keywords and tags for YouTube
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="youtube-url">Or YouTube URL (Optional)</Label>
                      <Input
                        id="youtube-url"
                        placeholder="https://youtube.com/watch?v=..."
                        value={youtubeUrl}
                        onChange={(e) => setYoutubeUrl(e.target.value)}
                        aria-describedby="youtube-url-help"
                      />
                      <p id="youtube-url-help" className="text-sm text-muted-foreground">
                        Analyze an existing video for keyword suggestions
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="facebook" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="facebook-keyword">Topic or Keyword</Label>
                      <Input
                        id="facebook-keyword"
                        placeholder="e.g., fitness tips"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        aria-describedby="facebook-keyword-help"
                      />
                      <p id="facebook-keyword-help" className="text-sm text-muted-foreground">
                        Generate engagement-focused Facebook hashtags
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="space-y-2">
                  <Label htmlFor="description-input">Content Description (Optional)</Label>
                  <Textarea
                    id="description-input"
                    placeholder="Describe your content in a few sentences..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    aria-describedby="description-help"
                  />
                  <p id="description-help" className="text-sm text-muted-foreground">
                    More details help generate better hashtags
                  </p>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  className="w-full"
                  size="lg"
                  aria-label="Generate hashtags"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Generate Hashtags
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Generated Results</CardTitle>
                <CardDescription>
                  Copy or download your optimized hashtags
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
                        aria-label="Copy hashtags to clipboard"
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
                        onClick={handleGenerate}
                        aria-label="Regenerate hashtags"
                      >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Regenerate
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold mb-3 text-foreground">
                          Hashtags ({result.hashtags.length})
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
                            Keywords & Suggestions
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

          <section className="mt-16" aria-labelledby="trending-heading">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 id="trending-heading" className="text-2xl font-bold text-foreground">
                Trending Searches
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Digital Marketing",
                "Fitness Motivation",
                "Travel Photography",
                "Food Blogger",
                "Tech Reviews",
                "Fashion Style",
                "Gaming Content",
                "Business Tips"
              ].map((topic, index) => (
                <Link 
                  key={index}
                  href={`/blog/${topic.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block p-4 border border-border rounded-lg hover:border-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={`View hashtags for ${topic}`}
                >
                  <p className="font-medium text-foreground">{topic}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Popular hashtags
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-border mt-20">
          <div className="container py-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-foreground mb-3">ViralHashtagFinder</h3>
                <p className="text-sm text-muted-foreground">
                  Free hashtag generator for social media growth
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Resources</h4>
                <nav className="space-y-2" aria-label="Footer navigation">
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
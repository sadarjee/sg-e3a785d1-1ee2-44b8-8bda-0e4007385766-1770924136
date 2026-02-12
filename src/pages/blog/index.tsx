import React, { useState } from "react";
import { GetStaticProps } from "next";
import { SEO } from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { BlogPost, Platform } from "@/types";
import { ArrowLeft, TrendingUp, Instagram, Youtube, Facebook } from "lucide-react";

interface BlogListingProps {
  posts: BlogPost[];
}

export default function BlogListing({ posts }: BlogListingProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | "all">("all");
  
  const filteredPosts = selectedPlatform === "all" 
    ? posts 
    : posts.filter(p => p.platform === selectedPlatform);

  const platformIcons = {
    instagram: Instagram,
    youtube: Youtube,
    facebook: Facebook
  };

  return (
    <>
      <SEO
        title="Blog - Free Hashtag & Keyword Guides | ViralHashtagFinder"
        description="Comprehensive guides on Instagram hashtags, YouTube keywords, and Facebook hashtag strategies. Learn how to grow your social media presence organically."
        url="https://viralhashtagfinder.com/blog"
      />

      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <nav className="bg-white dark:bg-gray-900 border-b border-border sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                ViralHashtagFinder
              </Link>
              <div className="flex gap-6">
                <Link href="/#tools" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Tools
                </Link>
                <Link href="/trending" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Trending
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Social Media Growth Guides
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
              Expert guides on hashtag strategies, keyword optimization, and social media growth tactics
            </p>
          </div>
        </div>

        {/* Platform Filter */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap gap-3 mb-8">
            <Button
              variant={selectedPlatform === "all" ? "default" : "outline"}
              onClick={() => setSelectedPlatform("all")}
              className="gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              All Posts ({posts.length})
            </Button>
            <Button
              variant={selectedPlatform === "instagram" ? "default" : "outline"}
              onClick={() => setSelectedPlatform("instagram")}
              className="gap-2"
            >
              <Instagram className="w-4 h-4" />
              Instagram ({posts.filter(p => p.platform === "instagram").length})
            </Button>
            <Button
              variant={selectedPlatform === "youtube" ? "default" : "outline"}
              onClick={() => setSelectedPlatform("youtube")}
              className="gap-2"
            >
              <Youtube className="w-4 h-4" />
              YouTube ({posts.filter(p => p.platform === "youtube").length})
            </Button>
            <Button
              variant={selectedPlatform === "facebook" ? "default" : "outline"}
              onClick={() => setSelectedPlatform("facebook")}
              className="gap-2"
            >
              <Facebook className="w-4 h-4" />
              Facebook ({posts.filter(p => p.platform === "facebook").length})
            </Button>
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredPosts.map((post) => {
              const Icon = platformIcons[post.platform];
              return (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className="w-5 h-5 text-blue-600" />
                        <Badge variant="secondary">
                          {post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl line-clamp-2">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                        {post.metaDescription}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{post.hashtags.length} hashtags</span>
                        <span>{new Date(post.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">No posts found for this platform yet.</p>
            </div>
          )}

          {/* CTA Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-0">
            <CardContent className="pt-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Generate Custom Hashtags for Your Content
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Use our free AI-powered tools to create optimized hashtags and keywords tailored to your specific content
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link href="/instagram-hashtag-generator">
                  <Button size="lg" className="gap-2">
                    <Instagram className="w-5 h-5" />
                    Instagram Tool
                  </Button>
                </Link>
                <Link href="/youtube-keyword-generator">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Youtube className="w-5 h-5" />
                    YouTube Tool
                  </Button>
                </Link>
                <Link href="/facebook-hashtag-generator">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Facebook className="w-5 h-5" />
                    Facebook Tool
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Tools</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/instagram-hashtag-generator" className="hover:text-white">Instagram Generator</Link></li>
                  <li><Link href="/youtube-keyword-generator" className="hover:text-white">YouTube Generator</Link></li>
                  <li><Link href="/facebook-hashtag-generator" className="hover:text-white">Facebook Generator</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Resources</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
                  <li><Link href="/trending" className="hover:text-white">Trending</Link></li>
                  <li><Link href="/author" className="hover:text-white">About</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Legal</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">ViralHashtagFinder</h3>
                <p className="text-gray-400">
                  Free AI-powered hashtag and keyword generation for social media growth.
                </p>
              </div>
            </div>
            <div className="text-center text-gray-400 pt-8 border-t border-gray-800">
              <p>&copy; {new Date().getFullYear()} ViralHashtagFinder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const blogsDir = path.join(process.cwd(), "src", "data", "blogs");
    
    // Ensure directory exists
    if (!fs.existsSync(blogsDir)) {
      fs.mkdirSync(blogsDir, { recursive: true });
      return {
        props: {
          posts: []
        },
        revalidate: 3600
      };
    }

    const files = fs.readdirSync(blogsDir);
    const posts: BlogPost[] = files
      .filter(file => file.endsWith(".json"))
      .map(file => {
        const content = fs.readFileSync(path.join(blogsDir, file), "utf-8");
        return JSON.parse(content) as BlogPost;
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return {
      props: {
        posts
      },
      revalidate: 3600
    };
  } catch (error) {
    console.error("Error loading blog posts:", error);
    return {
      props: {
        posts: []
      },
      revalidate: 3600
    };
  }
};
import React, { useState } from "react";
import { GetStaticProps } from "next";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Search, Calendar, Eye, TrendingUp } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];

interface BlogIndexProps {
  posts: BlogPost[];
}

export default function BlogIndex({ posts }: BlogIndexProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [platformFilter, setPlatformFilter] = useState<string>("all");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = !searchTerm || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.meta_description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPlatform = platformFilter === "all" || post.platform === platformFilter;

    return matchesSearch && matchesPlatform;
  });

  const platformColors: Record<string, string> = {
    instagram: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
    youtube: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    facebook: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
  };

  return (
    <Layout>
      <SEO
        title="Blog - ViralHashtagFinder | Social Media Marketing Tips"
        description="Expert guides on Instagram hashtags, YouTube keywords, and Facebook marketing strategies. Learn how to grow your social media presence."
      />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Social Media Blog</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert guides, tips, and strategies for Instagram, YouTube, and Facebook marketing
            </p>
          </div>

          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search articles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={platformFilter === "all" ? "default" : "outline"}
                    onClick={() => setPlatformFilter("all")}
                  >
                    All
                  </Button>
                  <Button
                    variant={platformFilter === "instagram" ? "default" : "outline"}
                    onClick={() => setPlatformFilter("instagram")}
                  >
                    Instagram
                  </Button>
                  <Button
                    variant={platformFilter === "youtube" ? "default" : "outline"}
                    onClick={() => setPlatformFilter("youtube")}
                  >
                    YouTube
                  </Button>
                  <Button
                    variant={platformFilter === "facebook" ? "default" : "outline"}
                    onClick={() => setPlatformFilter("facebook")}
                  >
                    Facebook
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-lg text-muted-foreground">No articles found. Try adjusting your filters.</p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={platformColors[post.platform || "instagram"]}>
                          {post.platform}
                        </Badge>
                        {post.is_ai_generated && (
                          <Badge variant="outline" className="text-xs">
                            AI
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                      <CardDescription className="line-clamp-3">
                        {post.meta_description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {new Date(post.published_at || post.created_at || "").toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{post.view_count || 0}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            )}
          </div>

          {/* CTA Section */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">Ready to Grow Your Social Media?</h2>
                <p className="text-primary-foreground/90 max-w-2xl mx-auto">
                  Use our free hashtag generator tools to find the best hashtags and keywords for your content
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <Link href="/instagram-hashtag-generator">
                    <Button variant="secondary" size="lg">
                      Instagram Generator
                    </Button>
                  </Link>
                  <Link href="/youtube-keyword-generator">
                    <Button variant="secondary" size="lg">
                      YouTube Generator
                    </Button>
                  </Link>
                  <Link href="/facebook-hashtag-generator">
                    <Button variant="secondary" size="lg">
                      Facebook Generator
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    
    const { data: posts, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Error fetching blog posts:", error);
      return {
        props: {
          posts: []
        },
        revalidate: 3600
      };
    }

    return {
      props: {
        posts: posts || []
      },
      revalidate: 3600 // Revalidate every hour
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
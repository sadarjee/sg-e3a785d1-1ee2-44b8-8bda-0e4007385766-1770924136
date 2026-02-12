import React from "react";
import { GetStaticProps, GetStaticPaths } from "next";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { Calendar, Eye, User, ArrowLeft, ExternalLink } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];
type FAQItem = { question: string; answer: string };

interface BlogPostProps {
  post: BlogPost;
}

export default function BlogPostPage({ post }: BlogPostProps) {
  const faqs = (post.faqs as FAQItem[]) || [];
  const internalLinks = (post.internal_links as string[]) || [];
  const relatedKeywords = (post.keywords as string[]) || [];

  const platformColors: Record<string, string> = {
    instagram: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
    youtube: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    facebook: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
  };

  const platformUrls: Record<string, string> = {
    instagram: "/instagram-hashtag-generator",
    youtube: "/youtube-keyword-generator",
    facebook: "/facebook-hashtag-generator"
  };

  // Schema.org structured data for Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta_description,
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: "ViralHashtagFinder Team",
      url: "https://viralhashtagfinder.com/author"
    },
    publisher: {
      "@type": "Organization",
      name: "ViralHashtagFinder",
      logo: {
        "@type": "ImageObject",
        url: "https://viralhashtagfinder.com/og-image.png"
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://viralhashtagfinder.com/blog/${post.slug}`
    }
  };

  // Schema.org structured data for FAQs
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  } : null;

  return (
    <Layout>
      <SEO
        title={post.title}
        description={post.meta_description || ""}
      />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <article className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Back Button */}
          <Link href="/blog">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </Link>

          {/* Article Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={platformColors[post.platform || "instagram"]}>
                {post.platform}
              </Badge>
              {post.is_ai_generated && (
                <Badge variant="outline">AI Generated</Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <Link href="/author" className="hover:underline">
                  ViralHashtagFinder Team
                </Link>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.published_at || post.created_at || ""}>
                  {new Date(post.published_at || post.created_at || "").toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </time>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{post.view_count || 0} views</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Article Content */}
          <div 
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content || "" }}
          />

          {/* Related Keywords */}
          {relatedKeywords.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Related Keywords</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {relatedKeywords.map((keyword, index) => (
                    <Badge key={index} variant="secondary">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* FAQs */}
          {faqs.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="space-y-2">
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                    {index < faqs.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* CTA Card */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">
                  Ready to Generate Your {post.platform} {post.platform === "youtube" ? "Keywords" : "Hashtags"}?
                </h2>
                <p className="text-primary-foreground/90">
                  Use our free tool to instantly generate optimized hashtags and keywords for your content
                </p>
                <Link href={platformUrls[post.platform || "instagram"]}>
                  <Button variant="secondary" size="lg">
                    Try {post.platform} Generator
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Related Articles */}
          {internalLinks.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {internalLinks.slice(0, 4).map((link, index) => (
                  <Link key={index} href={link}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-base">
                          {link.replace("/blog/", "").split("-").map((word) => 
                            word.charAt(0).toUpperCase() + word.slice(1)
                          ).join(" ")}
                        </CardTitle>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    
    const { data: posts, error } = await supabase
      .from("blog_posts")
      .select("slug")
      .eq("status", "published");

    if (error || !posts) {
      return {
        paths: [],
        fallback: "blocking"
      };
    }

    const paths = posts.map((post) => ({
      params: { slug: post.slug }
    }));

    return {
      paths,
      fallback: "blocking"
    };
  } catch (error) {
    console.error("Error getting blog paths:", error);
    return {
      paths: [],
      fallback: "blocking"
    };
  }
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const slug = params?.slug as string;

    if (!slug) {
      return { notFound: true };
    }

    const { data: post, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (error || !post) {
      return { notFound: true };
    }

    return {
      props: {
        post
      },
      revalidate: 3600 // Revalidate every hour
    };
  } catch (error) {
    console.error("Error loading blog post:", error);
    return { notFound: true };
  }
};
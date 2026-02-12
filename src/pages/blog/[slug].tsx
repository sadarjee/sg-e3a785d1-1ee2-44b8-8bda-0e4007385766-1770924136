import React from "react";
import { GetStaticProps, GetStaticPaths } from "next";
import { SEO } from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, ArrowLeft, TrendingUp, User } from "lucide-react";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { BlogPost, FAQItem } from "@/types";
import { useToast } from "@/hooks/use-toast";

interface BlogPageProps {
  post: BlogPost;
  faqs: FAQItem[];
}

export default function BlogPage({ post, faqs }: BlogPageProps) {
  const { toast } = useToast();

  const copyHashtags = () => {
    navigator.clipboard.writeText(post.hashtags.join(" "));
    toast({
      title: "Copied!",
      description: "Hashtags copied to clipboard"
    });
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.metaDescription,
    "datePublished": post.createdAt,
    "dateModified": post.updatedAt,
    "author": {
      "@type": "Person",
      "name": "Social Media Marketing Expert",
      "url": "https://viralhashtagfinder.com/author"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ViralHashtagFinder",
      "logo": {
        "@type": "ImageObject",
        "url": "https://viralhashtagfinder.com/og-image.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://viralhashtagfinder.com/blog/${post.slug}`
    }
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEO
        title={post.title}
        description={post.metaDescription}
        url={`https://viralhashtagfinder.com/blog/${post.slug}`}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container py-4">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Back to homepage"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Generator
            </Link>
          </div>
        </header>

        <main className="container py-12">
          <article className="max-w-4xl mx-auto">
            <header className="mb-8">
              <Badge variant="secondary" className="mb-4">
                {post.platform.charAt(0).toUpperCase() + post.platform.slice(1)} Hashtags
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {post.title}
              </h1>
              <p className="text-lg text-muted-foreground">
                {post.metaDescription}
              </p>
              <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground">
                <time dateTime={post.updatedAt}>
                  Updated: {new Date(post.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </time>
              </div>
            </header>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Quick Copy Hashtags</span>
                  <Button
                    size="sm"
                    onClick={copyHashtags}
                    aria-label="Copy all hashtags to clipboard"
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {post.hashtags.slice(0, 30).map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer hover:bg-secondary/80 transition-colors"
                      onClick={() => {
                        navigator.clipboard.writeText(tag);
                        toast({ title: "Copied!", description: `${tag} copied` });
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          navigator.clipboard.writeText(tag);
                          toast({ title: "Copied!", description: `${tag} copied` });
                        }
                      }}
                      aria-label={`Copy hashtag ${tag}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div 
              className="prose prose-slate dark:prose-invert max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br/>") }}
            />

            <section className="mb-12" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-3xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-border pb-6 last:border-0">
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {post.relatedPosts.length > 0 && (
              <section className="mb-12" aria-labelledby="related-heading">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <h2 id="related-heading" className="text-2xl font-bold text-foreground">
                    Related Hashtag Guides
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {post.relatedPosts.slice(0, 6).map((relatedSlug, index) => (
                    <Link
                      key={index}
                      href={`/blog/${relatedSlug}`}
                      className="block p-4 border border-border rounded-lg hover:border-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      aria-label={`View guide: ${relatedSlug.replace(/-/g, " ")}`}
                    >
                      <p className="font-medium text-foreground capitalize">
                        {relatedSlug.replace(/-/g, " ").replace(/hashtags for/i, "")}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        View hashtag guide
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Generate Your Own Hashtags
                </h2>
                <p className="text-muted-foreground mb-6">
                  Use our free tool to generate optimized hashtags for any keyword or topic.
                </p>
                <Link href="/">
                  <Button size="lg" className="w-full sm:w-auto">
                    Try Hashtag Generator
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </article>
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

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking"
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try {
    const slug = params?.slug as string;
    const blogDir = path.join(process.cwd(), "src", "data", "blogs");
    const filePath = path.join(blogDir, `${slug}.json`);

    if (!fs.existsSync(filePath)) {
      return { notFound: true };
    }

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const post: BlogPost = JSON.parse(fileContent);

    const { generateBlogPostFAQs } = await import("@/lib/blogGenerator");
    const faqs = generateBlogPostFAQs(post.keyword, post.platform);

    return {
      props: {
        post,
        faqs
      },
      revalidate: 86400
    };
  } catch (error) {
    console.error("Error loading blog post:", error);
    return { notFound: true };
  }
};
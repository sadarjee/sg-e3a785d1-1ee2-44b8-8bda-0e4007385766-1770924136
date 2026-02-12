import { GetServerSideProps } from "next";
import fs from "fs";
import path from "path";
import { BlogPost } from "@/types";

export default function Sitemap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const baseUrl = "https://viralhashtagfinder.com";
    
    // Static pages
    const staticPages = [
      { url: "", priority: "1.0", changefreq: "daily" },
      { url: "/instagram-hashtag-generator", priority: "0.9", changefreq: "weekly" },
      { url: "/youtube-keyword-generator", priority: "0.9", changefreq: "weekly" },
      { url: "/facebook-hashtag-generator", priority: "0.9", changefreq: "weekly" },
      { url: "/blog", priority: "0.8", changefreq: "daily" },
      { url: "/trending", priority: "0.8", changefreq: "daily" },
      { url: "/author", priority: "0.7", changefreq: "monthly" },
      { url: "/privacy", priority: "0.5", changefreq: "monthly" },
      { url: "/terms", priority: "0.5", changefreq: "monthly" }
    ];

    // Get all blog posts
    const blogsDir = path.join(process.cwd(), "src", "data", "blogs");
    let blogPosts: BlogPost[] = [];
    
    if (fs.existsSync(blogsDir)) {
      const files = fs.readdirSync(blogsDir);
      blogPosts = files
        .filter(file => file.endsWith(".json"))
        .map(file => {
          const content = fs.readFileSync(path.join(blogsDir, file), "utf-8");
          return JSON.parse(content) as BlogPost;
        });
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages.map(page => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join("")}
  ${blogPosts.map(post => `
  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${post.updatedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join("")}
</urlset>`;

    res.setHeader("Content-Type", "text/xml");
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
    res.write(sitemap);
    res.end();

    return {
      props: {}
    };
  } catch (error) {
    console.error("Error generating sitemap:", error);
    res.statusCode = 500;
    res.end();
    return {
      props: {}
    };
  }
};
import { GetServerSideProps } from "next";
import fs from "fs";
import path from "path";

function generateSiteMap(blogSlugs: string[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://viralhashtagfinder.com</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://viralhashtagfinder.com/trending</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  ${blogSlugs
    .map((slug) => {
      return `
  <url>
    <loc>https://viralhashtagfinder.com/blog/${slug}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
    })
    .join("")}
</urlset>`;
}

export default function SiteMap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const blogDir = path.join(process.cwd(), "src", "data", "blogs");
    
    let blogSlugs: string[] = [];
    if (fs.existsSync(blogDir)) {
      const files = fs.readdirSync(blogDir);
      blogSlugs = files
        .filter(file => file.endsWith(".json"))
        .map(file => file.replace(".json", ""));
    }

    const sitemap = generateSiteMap(blogSlugs);

    res.setHeader("Content-Type", "text/xml");
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
    res.write(sitemap);
    res.end();

    return {
      props: {}
    };
  } catch (error) {
    console.error("Sitemap generation error:", error);
    res.statusCode = 500;
    res.end();
    return {
      props: {}
    };
  }
};
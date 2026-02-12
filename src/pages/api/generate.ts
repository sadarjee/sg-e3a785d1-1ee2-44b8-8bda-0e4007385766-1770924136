import type { NextApiRequest, NextApiResponse } from "next";
import { GenerateRequest, GeneratedResult } from "@/types";
import { generateHashtags } from "@/lib/hashtagGenerator";
import { generateBlogPost } from "@/lib/blogGenerator";
import fs from "fs";
import path from "path";

const CACHE_DIR = path.join(process.cwd(), ".cache");
const BLOG_DIR = path.join(process.cwd(), "src", "data", "blogs");

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

if (!fs.existsSync(BLOG_DIR)) {
  fs.mkdirSync(BLOG_DIR, { recursive: true });
}

function getCacheKey(platform: string, keyword: string): string {
  return `${platform}-${keyword.toLowerCase().replace(/\s+/g, "-")}`;
}

function getCachedResult(cacheKey: string): GeneratedResult | null {
  try {
    const cachePath = path.join(CACHE_DIR, `${cacheKey}.json`);
    if (fs.existsSync(cachePath)) {
      const cached = JSON.parse(fs.readFileSync(cachePath, "utf-8"));
      const age = Date.now() - new Date(cached.timestamp).getTime();
      if (age < 24 * 60 * 60 * 1000) {
        return cached.data;
      }
    }
  } catch (error) {
    console.error("Cache read error:", error);
  }
  return null;
}

function setCachedResult(cacheKey: string, data: GeneratedResult): void {
  try {
    const cachePath = path.join(CACHE_DIR, `${cacheKey}.json`);
    fs.writeFileSync(
      cachePath,
      JSON.stringify({ data, timestamp: new Date().toISOString() }, null, 2)
    );
  } catch (error) {
    console.error("Cache write error:", error);
  }
}

function saveBlogPost(slug: string, content: string): void {
  try {
    const blogPath = path.join(BLOG_DIR, `${slug}.json`);
    fs.writeFileSync(blogPath, content);
  } catch (error) {
    console.error("Blog save error:", error);
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { platform, keyword, description, youtubeUrl }: GenerateRequest = req.body;

    if (!platform || !keyword) {
      return res.status(400).json({ error: "Platform and keyword are required" });
    }

    const cacheKey = getCacheKey(platform, keyword);
    const cached = getCachedResult(cacheKey);

    if (cached) {
      return res.status(200).json(cached);
    }

    const result = generateHashtags(platform, keyword, description || "");

    setCachedResult(cacheKey, result);

    const blogPost = generateBlogPost(
      keyword,
      platform,
      result.hashtags,
      result.relatedTopics
    );
    saveBlogPost(blogPost.slug, JSON.stringify(blogPost, null, 2));

    return res.status(200).json(result);
  } catch (error) {
    console.error("Generation error:", error);
    return res.status(500).json({ error: "Failed to generate hashtags" });
  }
}
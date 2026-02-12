import { generateSlug } from "./blogGenerator";
import { 
  generateInstagramHashtags, 
  generateYouTubeKeywords, 
  generateFacebookHashtags, 
  generateBlogContent 
} from "./openai";
import { Platform, BlogPost } from "@/types";
import fs from "fs";
import path from "path";

// Keyword pool for daily blog generation
const keywordPool = {
  instagram: [
    "fitness motivation",
    "travel photography",
    "food blogger",
    "fashion style",
    "digital marketing",
    "small business tips",
    "content creator",
    "photography tips",
    "real estate marketing",
    "personal branding",
    "beauty influencer",
    "pet lover",
    "lifestyle blogger",
    "entrepreneur mindset",
    "social media growth",
    "wedding photography",
    "sustainable living",
    "home decor ideas",
    "makeup tutorial",
    "fitness journey",
    "travel influencer",
    "food photography",
    "fashion trends 2024",
    "digital nomad",
    "personal trainer",
    "skincare routine",
    "interior design",
    "yoga practice",
    "healthy recipes",
    "business coach"
  ],
  youtube: [
    "gaming channel growth",
    "tech review channel",
    "cooking tutorial",
    "fitness workout videos",
    "educational content",
    "vlog tips",
    "product review strategy",
    "music channel promotion",
    "tutorial videos",
    "comedy sketches",
    "travel vlogs",
    "diy projects",
    "unboxing videos",
    "reaction videos",
    "how to videos",
    "podcast clips",
    "live streaming tips",
    "gaming highlights",
    "beauty tutorials",
    "car reviews",
    "real estate tours",
    "motivation speeches",
    "financial advice",
    "coding tutorials",
    "language learning",
    "animation channel",
    "sports highlights",
    "health tips",
    "parenting advice",
    "pet training"
  ],
  facebook: [
    "local business marketing",
    "community engagement",
    "event promotion",
    "group management",
    "customer service tips",
    "brand awareness",
    "nonprofit fundraising",
    "local events",
    "small business growth",
    "facebook marketplace",
    "restaurant promotion",
    "real estate listings",
    "political campaigns",
    "church community",
    "sports team updates",
    "school announcements",
    "garage sale",
    "neighborhood watch",
    "charity events",
    "book club",
    "fitness classes",
    "art exhibitions",
    "music events",
    "farmers market",
    "job postings",
    "apartment rentals",
    "car sales",
    "local services",
    "pet adoption",
    "yard services"
  ]
};

// Topic categories for clustering
const topicClusters = {
  instagram: [
    { category: "Business & Marketing", keywords: ["small business tips", "digital marketing", "entrepreneur mindset", "personal branding", "business coach"] },
    { category: "Health & Fitness", keywords: ["fitness motivation", "fitness journey", "personal trainer", "yoga practice", "healthy recipes"] },
    { category: "Creative Content", keywords: ["travel photography", "food blogger", "photography tips", "food photography", "content creator"] },
    { category: "Lifestyle & Fashion", keywords: ["fashion style", "beauty influencer", "lifestyle blogger", "fashion trends 2024", "home decor ideas"] }
  ],
  youtube: [
    { category: "Gaming & Entertainment", keywords: ["gaming channel growth", "gaming highlights", "reaction videos", "comedy sketches", "live streaming tips"] },
    { category: "Education & Tutorials", keywords: ["tutorial videos", "how to videos", "coding tutorials", "educational content", "language learning"] },
    { category: "Lifestyle & Vlogs", keywords: ["travel vlogs", "vlog tips", "diy projects", "parenting advice", "pet training"] },
    { category: "Tech & Reviews", keywords: ["tech review channel", "product review strategy", "unboxing videos", "car reviews", "animation channel"] }
  ],
  facebook: [
    { category: "Local Business", keywords: ["local business marketing", "small business growth", "restaurant promotion", "facebook marketplace", "local services"] },
    { category: "Community & Events", keywords: ["community engagement", "event promotion", "local events", "charity events", "neighborhood watch"] },
    { category: "Organizations", keywords: ["nonprofit fundraising", "church community", "sports team updates", "school announcements", "book club"] },
    { category: "Services & Classifieds", keywords: ["real estate listings", "job postings", "apartment rentals", "car sales", "pet adoption"] }
  ]
};

export interface DailyBlogTask {
  date: string;
  postsGenerated: number;
  topics: string[];
  errors: string[];
}

export interface BlogMetadata {
  slug: string;
  title: string;
  platform: Platform;
  keyword: string;
  category: string;
  publishedAt: string;
  inboundLinks: number;
  outboundLinks: string[];
}

/**
 * Select 10 diverse keywords for daily blog generation
 */
export function selectDailyKeywords(): Array<{ platform: Platform; keyword: string; category: string }> {
  const selected: Array<{ platform: Platform; keyword: string; category: string }> = [];
  const platforms: Platform[] = ["instagram", "youtube", "facebook"];
  
  // Distribute evenly across platforms (3-4 posts per platform)
  const postsPerPlatform = Math.floor(10 / platforms.length);
  const remainder = 10 % platforms.length;
  
  platforms.forEach((platform, index) => {
    const count = postsPerPlatform + (index < remainder ? 1 : 0);
    const pool = keywordPool[platform];
    const clusters = topicClusters[platform];
    
    // Select keywords ensuring diversity across categories
    const usedCategories = new Set<string>();
    let attempts = 0;
    
    while (selected.filter(s => s.platform === platform).length < count && attempts < 100) {
      const keyword = pool[Math.floor(Math.random() * pool.length)];
      
      // Find which category this keyword belongs to
      const cluster = clusters.find(c => c.keywords.includes(keyword));
      const category = cluster?.category || "General";
      
      // Ensure we don't have too many from same category
      const categoryCount = selected.filter(s => s.category === category).length;
      
      if (categoryCount < 2 && !selected.find(s => s.keyword === keyword)) {
        selected.push({ platform, keyword, category });
        usedCategories.add(category);
      }
      
      attempts++;
    }
  });
  
  return selected;
}

/**
 * Generate a single blog post and save to filesystem
 */
export async function generateAndSaveBlog(
  platform: Platform,
  keyword: string,
  category: string
): Promise<BlogMetadata | null> {
  try {
    // 1. Generate Hashtags/Keywords based on platform
    let hashtags: string[] = [];
    
    if (platform === "instagram") {
      hashtags = await generateInstagramHashtags(keyword);
    } else if (platform === "youtube") {
      const ytResult = await generateYouTubeKeywords(keyword);
      hashtags = ytResult.tags; // Use tags as hashtags/keywords
    } else if (platform === "facebook") {
      const fbResult = await generateFacebookHashtags(keyword);
      hashtags = fbResult.hashtags;
    }

    // 2. Generate Blog Content using AI
    const aiContent = await generateBlogContent(keyword, platform);

    // 3. Construct Blog Post Object
    const slug = generateSlug(keyword, platform);
    
    const blogPost: BlogPost = {
      slug,
      title: aiContent.title,
      metaDescription: aiContent.metaDescription,
      content: aiContent.content,
      platform,
      keyword,
      hashtags: hashtags.slice(0, 30), // Limit to 30
      relatedPosts: [], // Will be filled by internal linking logic later
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Create metadata
    const metadata: BlogMetadata = {
      slug: blogPost.slug,
      title: blogPost.title,
      platform,
      keyword,
      category,
      publishedAt: new Date().toISOString(),
      inboundLinks: 0,
      outboundLinks: []
    };
    
    // Save blog post to filesystem
    const blogsDir = path.join(process.cwd(), "src", "data", "blogs");
    if (!fs.existsSync(blogsDir)) {
      fs.mkdirSync(blogsDir, { recursive: true });
    }
    
    const filePath = path.join(blogsDir, `${blogPost.slug}.json`);
    fs.writeFileSync(filePath, JSON.stringify(blogPost, null, 2));
    
    // Save metadata
    const metadataDir = path.join(process.cwd(), "src", "data", "metadata");
    if (!fs.existsSync(metadataDir)) {
      fs.mkdirSync(metadataDir, { recursive: true });
    }
    
    const metadataPath = path.join(metadataDir, `${blogPost.slug}.json`);
    fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
    
    return metadata;
  } catch (error) {
    console.error(`Error generating blog for keyword "${keyword}":`, error);
    return null;
  }
}

/**
 * Load all blog metadata
 */
export function loadAllBlogMetadata(): BlogMetadata[] {
  const metadataDir = path.join(process.cwd(), "src", "data", "metadata");
  
  if (!fs.existsSync(metadataDir)) {
    return [];
  }
  
  const files = fs.readdirSync(metadataDir);
  const metadata: BlogMetadata[] = [];
  
  files.forEach(file => {
    if (file.endsWith(".json")) {
      const filePath = path.join(metadataDir, file);
      const content = fs.readFileSync(filePath, "utf-8");
      metadata.push(JSON.parse(content));
    }
  });
  
  return metadata;
}

/**
 * Find related blog posts for internal linking
 */
export function findRelatedPosts(
  currentSlug: string,
  currentKeyword: string,
  currentPlatform: Platform,
  currentCategory: string,
  limit: number = 5
): BlogMetadata[] {
  const allMetadata = loadAllBlogMetadata();
  const related: Array<{ post: BlogMetadata; score: number }> = [];
  
  allMetadata.forEach(post => {
    if (post.slug === currentSlug) return;
    
    let score = 0;
    
    // Same platform = high relevance
    if (post.platform === currentPlatform) score += 3;
    
    // Same category = high relevance
    if (post.category === currentCategory) score += 4;
    
    // Keyword overlap
    const currentWords = currentKeyword.toLowerCase().split(" ");
    const postWords = post.keyword.toLowerCase().split(" ");
    const overlap = currentWords.filter(w => postWords.includes(w)).length;
    score += overlap * 2;
    
    // Title similarity
    if (post.title.toLowerCase().includes(currentKeyword.toLowerCase())) {
      score += 2;
    }
    
    if (score > 0) {
      related.push({ post, score });
    }
  });
  
  // Sort by score and return top results
  return related
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(r => r.post);
}

/**
 * Update internal links in blog posts
 */
export function updateInternalLinks(slug: string, relatedSlugs: string[]): void {
  const blogsDir = path.join(process.cwd(), "src", "data", "blogs");
  const filePath = path.join(blogsDir, `${slug}.json`);
  
  if (!fs.existsSync(filePath)) return;
  
  const content = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  content.relatedPosts = relatedSlugs;
  
  fs.writeFileSync(filePath, JSON.stringify(content, null, 2));
  
  // Update metadata
  const metadataDir = path.join(process.cwd(), "src", "data", "metadata");
  const metadataPath = path.join(metadataDir, `${slug}.json`);
  
  if (fs.existsSync(metadataPath)) {
    const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf-8"));
    metadata.outboundLinks = relatedSlugs;
    fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
  }
  
  // Update inbound link counts for related posts
  relatedSlugs.forEach(relatedSlug => {
    const relatedMetadataPath = path.join(metadataDir, `${relatedSlug}.json`);
    if (fs.existsSync(relatedMetadataPath)) {
      const relatedMetadata = JSON.parse(fs.readFileSync(relatedMetadataPath, "utf-8"));
      relatedMetadata.inboundLinks = (relatedMetadata.inboundLinks || 0) + 1;
      fs.writeFileSync(relatedMetadataPath, JSON.stringify(relatedMetadata, null, 2));
    }
  });
}

/**
 * Find and fix orphan pages (pages with no inbound links)
 */
export function findOrphanPages(): BlogMetadata[] {
  const allMetadata = loadAllBlogMetadata();
  return allMetadata.filter(post => (post.inboundLinks || 0) === 0);
}

/**
 * Automatically link orphan pages to related content
 */
export function fixOrphanPages(): number {
  const orphans = findOrphanPages();
  let fixed = 0;
  
  orphans.forEach(orphan => {
    // Find posts that could link to this orphan
    const related = findRelatedPosts(
      orphan.slug,
      orphan.keyword,
      orphan.platform,
      orphan.category,
      3
    );
    
    if (related.length > 0) {
      // Add link from related posts to orphan
      related.forEach(relatedPost => {
        const blogsDir = path.join(process.cwd(), "src", "data", "blogs");
        const filePath = path.join(blogsDir, `${relatedPost.slug}.json`);
        
        if (fs.existsSync(filePath)) {
          const content = JSON.parse(fs.readFileSync(filePath, "utf-8"));
          if (!content.relatedPosts) content.relatedPosts = [];
          
          if (!content.relatedPosts.includes(orphan.slug)) {
            content.relatedPosts.push(orphan.slug);
            fs.writeFileSync(filePath, JSON.stringify(content, null, 2));
            
            // Update metadata
            const metadataDir = path.join(process.cwd(), "src", "data", "metadata");
            const metadataPath = path.join(metadataDir, `${relatedPost.slug}.json`);
            
            if (fs.existsSync(metadataPath)) {
              const metadata = JSON.parse(fs.readFileSync(metadataPath, "utf-8"));
              if (!metadata.outboundLinks) metadata.outboundLinks = [];
              metadata.outboundLinks.push(orphan.slug);
              fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
            }
            
            // Update orphan inbound count
            const orphanMetadataPath = path.join(metadataDir, `${orphan.slug}.json`);
            if (fs.existsSync(orphanMetadataPath)) {
              const orphanMetadata = JSON.parse(fs.readFileSync(orphanMetadataPath, "utf-8"));
              orphanMetadata.inboundLinks = (orphanMetadata.inboundLinks || 0) + 1;
              fs.writeFileSync(orphanMetadataPath, JSON.stringify(orphanMetadata, null, 2));
            }
          }
        }
      });
      
      fixed++;
    }
  });
  
  return fixed;
}

/**
 * Main daily blog generation function
 */
export async function runDailyBlogGeneration(): Promise<DailyBlogTask> {
  const task: DailyBlogTask = {
    date: new Date().toISOString(),
    postsGenerated: 0,
    topics: [],
    errors: []
  };
  
  try {
    // Select 10 keywords
    const keywords = selectDailyKeywords();
    
    // Generate blogs sequentially to avoid rate limiting
    for (const { platform, keyword, category } of keywords) {
      try {
        const metadata = await generateAndSaveBlog(platform, keyword, category);
        
        if (metadata) {
          task.postsGenerated++;
          task.topics.push(`${platform}:${keyword}`);
          
          // Find and add internal links
          const related = findRelatedPosts(
            metadata.slug,
            keyword,
            platform,
            category,
            5
          );
          
          updateInternalLinks(
            metadata.slug,
            related.map(r => r.slug)
          );
          
          // Add small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        task.errors.push(`${keyword}: ${errorMsg}`);
      }
    }
    
    // Fix any orphan pages after generation
    const orphansFixed = fixOrphanPages();
    console.log(`Fixed ${orphansFixed} orphan pages`);
    
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    task.errors.push(`System error: ${errorMsg}`);
  }
  
  // Save task log
  const logsDir = path.join(process.cwd(), "src", "data", "logs");
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }
  
  const logPath = path.join(logsDir, `${new Date().toISOString().split("T")[0]}.json`);
  fs.writeFileSync(logPath, JSON.stringify(task, null, 2));
  
  return task;
}

/**
 * Check for duplicate content similarity
 */
export function checkDuplicateContent(newContent: string, existingPosts: string[]): boolean {
  // Simple similarity check - can be enhanced with more sophisticated algorithms
  const newWords = new Set(newContent.toLowerCase().split(/\s+/));
  
  for (const existingSlug of existingPosts) {
    const blogsDir = path.join(process.cwd(), "src", "data", "blogs");
    const filePath = path.join(blogsDir, `${existingSlug}.json`);
    
    if (fs.existsSync(filePath)) {
      const existing = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      const existingWords = new Set(existing.content.toLowerCase().split(/\s+/));
      
      // Calculate overlap
      const overlap = [...newWords].filter(w => existingWords.has(w)).length;
      const similarity = overlap / Math.max(newWords.size, existingWords.size);
      
      // If more than 50% similar, consider it duplicate
      if (similarity > 0.5) {
        return true;
      }
    }
  }
  
  return false;
}

/**
 * Get blog statistics
 */
export function getBlogStats() {
  const allMetadata = loadAllBlogMetadata();
  const orphans = findOrphanPages();
  
  const platformCounts = {
    instagram: allMetadata.filter(p => p.platform === "instagram").length,
    youtube: allMetadata.filter(p => p.platform === "youtube").length,
    facebook: allMetadata.filter(p => p.platform === "facebook").length
  };
  
  const categoryCounts: Record<string, number> = {};
  allMetadata.forEach(post => {
    categoryCounts[post.category] = (categoryCounts[post.category] || 0) + 1;
  });
  
  return {
    totalPosts: allMetadata.length,
    platformCounts,
    categoryCounts,
    orphanCount: orphans.length,
    avgInboundLinks: allMetadata.reduce((sum, p) => sum + (p.inboundLinks || 0), 0) / allMetadata.length,
    avgOutboundLinks: allMetadata.reduce((sum, p) => sum + (p.outboundLinks?.length || 0), 0) / allMetadata.length
  };
}
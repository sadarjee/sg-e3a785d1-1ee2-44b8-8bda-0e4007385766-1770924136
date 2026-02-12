import { generateSlug } from "./blogGenerator";
import { 
  generateInstagramHashtags, 
  generateYouTubeKeywords,
  generateFacebookHashtags,
  generateBlogContent
} from "./openai";
import { Platform } from "@/types";
import { createBlogPost, getRelatedPosts, searchPostsByKeyword } from "@/services/blogService";

// Topic clusters for organized content generation
const TOPIC_CLUSTERS = {
  instagram: {
    pillar: "instagram-hashtags",
    topics: [
      "fitness", "fashion", "food", "travel", "photography", "beauty", 
      "lifestyle", "business", "motivation", "art", "pets", "nature",
      "health", "yoga", "dance", "music", "gaming", "sports",
      "realestate", "marketing", "entrepreneur", "wedding", "baby",
      "diy", "crafts", "home", "garden", "books", "coffee"
    ]
  },
  youtube: {
    pillar: "youtube-keywords",
    topics: [
      "tutorial", "vlog", "gaming", "review", "unboxing", "howto",
      "cooking", "fitness", "makeup", "tech", "music", "comedy",
      "education", "animation", "podcast", "interview", "documentary",
      "travel", "finance", "productivity", "software", "mobile",
      "app", "gadget", "camera", "editing", "streaming"
    ]
  },
  facebook: {
    pillar: "facebook-hashtags",
    topics: [
      "localbusiness", "community", "events", "nonprofit", "charity",
      "family", "parenting", "education", "news", "politics",
      "healthyliving", "recipes", "smallbusiness", "ecommerce", "sales",
      "customer", "service", "networking", "professional", "career",
      "leadership", "teamwork", "innovation", "technology", "science"
    ]
  }
};

// Generate keywords with variety
function generateDailyKeywords(count: number = 10): Array<{ keyword: string; platform: Platform }> {
  const keywords: Array<{ keyword: string; platform: Platform }> = [];
  const platforms: Platform[] = ["instagram", "youtube", "facebook"];
  
  // Distribute evenly across platforms
  const perPlatform = Math.floor(count / 3);
  
  platforms.forEach((platform) => {
    const topics = TOPIC_CLUSTERS[platform].topics;
    
    for (let i = 0; i < perPlatform; i++) {
      const randomTopic = topics[Math.floor(Math.random() * topics.length)];
      const variations = [
        randomTopic,
        `${randomTopic} tips`,
        `best ${randomTopic}`,
        `${randomTopic} ideas`,
        `${randomTopic} 2024`,
        `${randomTopic} guide`,
        `${randomTopic} for beginners`
      ];
      
      const keyword = variations[Math.floor(Math.random() * variations.length)];
      keywords.push({ keyword, platform });
    }
  });
  
  // Fill remaining slots randomly
  while (keywords.length < count) {
    const platform = platforms[Math.floor(Math.random() * platforms.length)];
    const topics = TOPIC_CLUSTERS[platform].topics;
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    keywords.push({ keyword: randomTopic, platform });
  }
  
  return keywords;
}

// Check for duplicate topics to prevent keyword cannibalization
async function isDuplicateTopic(keyword: string, platform: Platform): Promise<boolean> {
  const existingPosts = await searchPostsByKeyword(keyword, 5);
  return existingPosts.length > 0;
}

// Generate and save a single blog post to Supabase
export async function generateAndSaveBlog(keyword: string, platform: Platform): Promise<boolean | null> {
  try {
    console.log(`Generating blog for keyword: ${keyword} (${platform})`);
    
    // Check for duplicates
    const isDuplicate = await isDuplicateTopic(keyword, platform);
    if (isDuplicate) {
      console.log(`Skipping duplicate topic: ${keyword}`);
      return false;
    }
    
    // Generate hashtags/keywords based on platform
    let hashtags: string[] = [];
    if (platform === "instagram") {
      hashtags = await generateInstagramHashtags(keyword);
    } else if (platform === "youtube") {
      const youtubeData = await generateYouTubeKeywords(keyword);
      hashtags = [...youtubeData.keywords, ...youtubeData.tags];
    } else if (platform === "facebook") {
      const facebookData = await generateFacebookHashtags(keyword);
      hashtags = facebookData.hashtags;
    }
    
    // Get related posts for internal linking
    const relatedPosts = await getRelatedPosts(keyword, platform, undefined, 5);
    const relatedTopics = relatedPosts.map((p) => p.keyword || p.slug);
    
    // Generate blog content using AI
    const blogContent = await generateBlogContent(keyword, platform, hashtags, relatedTopics);
    
    // Create slug
    const slug = generateSlug(keyword, platform);
    
    // Prepare blog post data
    const blogPost = {
      slug,
      title: blogContent.title,
      meta_description: blogContent.metaDescription,
      content: blogContent.content,
      platform,
      keyword,
      keywords: blogContent.relatedKeywords,
      faqs: blogContent.faqs,
      status: "published" as const,
      is_ai_generated: true,
      internal_links: relatedPosts.map((p) => `/blog/${p.slug}`),
      related_posts: relatedPosts.map((p) => p.id),
      published_at: new Date().toISOString()
    };
    
    // Save to Supabase
    await createBlogPost(blogPost);
    
    console.log(`✅ Successfully generated and saved: ${slug}`);
    return true;
  } catch (error) {
    console.error(`Error generating blog for keyword "${keyword}":`, error);
    return null;
  }
}

// Main function to run daily blog generation
export async function runDailyBlogGeneration(count: number = 10): Promise<{
  success: number;
  failed: number;
  skipped: number;
}> {
  console.log(`Starting daily blog generation (${count} posts)...`);
  
  const keywords = generateDailyKeywords(count);
  const results = { success: 0, failed: 0, skipped: 0 };
  
  for (const { keyword, platform } of keywords) {
    const result = await generateAndSaveBlog(keyword, platform);
    
    if (result === true) {
      results.success++;
    } else if (result === false) {
      results.skipped++;
    } else {
      results.failed++;
    }
    
    // Rate limiting: wait 2 seconds between generations to avoid API limits
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  
  console.log(`Daily blog generation complete:`, results);
  return results;
}

// Fix orphan pages by adding internal links
export async function fixOrphanPages(): Promise<number> {
  const { findOrphanPosts, updateBlogPost, getRelatedPosts } = await import("@/services/blogService");
  
  const orphans = await findOrphanPosts();
  let fixed = 0;
  
  for (const orphan of orphans) {
    try {
      // Find related posts
      const related = await getRelatedPosts(orphan.keyword || orphan.slug, orphan.platform || "instagram", orphan.id, 5);
      
      if (related.length > 0) {
        await updateBlogPost(orphan.id, {
          internal_links: related.map((p) => `/blog/${p.slug}`),
          related_posts: related.map((p) => p.id)
        });
        fixed++;
      }
    } catch (error) {
      console.error(`Error fixing orphan ${orphan.slug}:`, error);
    }
  }
  
  console.log(`Fixed ${fixed} orphan pages`);
  return fixed;
}

// Get blog generation statistics
export async function getBlogGenerationStats() {
  const { getBlogStats } = await import("@/services/blogService");
  return await getBlogStats();
}
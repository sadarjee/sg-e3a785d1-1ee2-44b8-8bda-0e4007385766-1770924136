import { Platform, GeneratedResult } from "@/types";

const instagramHashtagPool = {
  broad: ["viral", "trending", "explore", "instagood", "instagram", "reels", "reelsinstagram", "explorepage"],
  engagement: ["like", "follow", "comment", "share", "save", "viral", "fyp"],
  growth: ["growth", "socialmedia", "marketing", "brand", "business", "entrepreneur"]
};

const youtubeKeywordPool = {
  seo: ["tutorial", "howto", "guide", "tips", "tricks", "best", "top", "review"],
  engagement: ["subscribe", "like", "share", "comment", "bell"],
  content: ["video", "channel", "youtube", "watch", "new", "latest"]
};

const facebookHashtagPool = {
  engagement: ["facebook", "fb", "like", "share", "follow", "community"],
  reach: ["viral", "trending", "popular", "news", "update"],
  business: ["business", "marketing", "socialmedia", "entrepreneur", "growth"]
};

function generateInstagramHashtags(keyword: string, description: string): string[] {
  const hashtags = new Set<string>();
  const keywordBase = keyword.toLowerCase().replace(/\s+/g, "");
  
  hashtags.add(`#${keywordBase}`);
  hashtags.add(`#${keywordBase}s`);
  hashtags.add(`#${keywordBase}daily`);
  hashtags.add(`#${keywordBase}tips`);
  hashtags.add(`#${keywordBase}life`);
  
  const words = keyword.toLowerCase().split(/\s+/);
  words.forEach(word => {
    if (word.length > 3) {
      hashtags.add(`#${word}`);
      hashtags.add(`#${word}gram`);
    }
  });
  
  instagramHashtagPool.broad.forEach(tag => hashtags.add(`#${tag}`));
  instagramHashtagPool.engagement.slice(0, 4).forEach(tag => hashtags.add(`#${tag}`));
  instagramHashtagPool.growth.slice(0, 3).forEach(tag => hashtags.add(`#${tag}`));
  
  if (description) {
    const descWords = description.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
    descWords.slice(0, 5).forEach(word => hashtags.add(`#${word}`));
  }
  
  return Array.from(hashtags).slice(0, 30);
}

function generateYoutubeKeywords(keyword: string, description: string): string[] {
  const keywords = new Set<string>();
  
  keywords.add(keyword);
  keywords.add(`${keyword} tutorial`);
  keywords.add(`${keyword} guide`);
  keywords.add(`${keyword} tips`);
  keywords.add(`how to ${keyword}`);
  keywords.add(`best ${keyword}`);
  keywords.add(`${keyword} for beginners`);
  keywords.add(`${keyword} explained`);
  
  const words = keyword.split(/\s+/);
  words.forEach(word => {
    if (word.length > 3) {
      keywords.add(word);
      keywords.add(`${word} tips`);
    }
  });
  
  youtubeKeywordPool.seo.forEach(tag => {
    keywords.add(`${keyword} ${tag}`);
  });
  
  if (description) {
    const descWords = description.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
    descWords.slice(0, 5).forEach(word => keywords.add(word));
  }
  
  return Array.from(keywords).slice(0, 25);
}

function generateFacebookHashtags(keyword: string, description: string): string[] {
  const hashtags = new Set<string>();
  const keywordBase = keyword.toLowerCase().replace(/\s+/g, "");
  
  hashtags.add(`#${keywordBase}`);
  hashtags.add(`#${keywordBase}community`);
  hashtags.add(`#${keywordBase}fans`);
  hashtags.add(`#${keywordBase}lovers`);
  
  const words = keyword.toLowerCase().split(/\s+/);
  words.forEach(word => {
    if (word.length > 3) {
      hashtags.add(`#${word}`);
    }
  });
  
  facebookHashtagPool.engagement.forEach(tag => hashtags.add(`#${tag}`));
  facebookHashtagPool.reach.slice(0, 4).forEach(tag => hashtags.add(`#${tag}`));
  facebookHashtagPool.business.slice(0, 3).forEach(tag => hashtags.add(`#${tag}`));
  
  if (description) {
    const descWords = description.toLowerCase().match(/\b[a-z]{4,}\b/g) || [];
    descWords.slice(0, 5).forEach(word => hashtags.add(`#${word}`));
  }
  
  return Array.from(hashtags).slice(0, 25);
}

function generateRelatedTopics(keyword: string, platform: Platform): string[] {
  const topics = new Set<string>();
  const words = keyword.toLowerCase().split(/\s+/);
  
  topics.add(`${keyword} strategy`);
  topics.add(`${keyword} ideas`);
  topics.add(`${keyword} inspiration`);
  topics.add(`best ${keyword}`);
  topics.add(`${keyword} trends`);
  
  words.forEach(word => {
    if (word.length > 4) {
      topics.add(`${word} tips`);
      topics.add(`${word} guide`);
    }
  });
  
  return Array.from(topics).slice(0, 10);
}

export function generateHashtags(
  keyword: string,
  platform: Platform,
  description: string = "",
  youtubeUrl: string = ""
): GeneratedResult {
  let hashtags: string[] = [];
  let keywords: string[] = [];
  
  switch (platform) {
    case "instagram":
      hashtags = generateInstagramHashtags(keyword, description);
      keywords = generateYoutubeKeywords(keyword, description).slice(0, 10);
      break;
    case "youtube":
      keywords = generateYoutubeKeywords(keyword, description);
      hashtags = generateInstagramHashtags(keyword, description).slice(0, 15);
      break;
    case "facebook":
      hashtags = generateFacebookHashtags(keyword, description);
      keywords = generateYoutubeKeywords(keyword, description).slice(0, 10);
      break;
  }
  
  const suggestions = keywords.length > 0 ? keywords : hashtags.slice(0, 10);
  const relatedTopics = generateRelatedTopics(keyword, platform);
  
  return {
    platform,
    keyword,
    hashtags,
    keywords,
    suggestions,
    relatedTopics,
    generatedAt: new Date().toISOString()
  };
}

export function extractYoutubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  
  return null;
}
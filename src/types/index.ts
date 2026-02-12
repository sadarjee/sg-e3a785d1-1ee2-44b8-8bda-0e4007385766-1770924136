export type Platform = "instagram" | "youtube" | "facebook";

export interface GenerateRequest {
  platform: Platform;
  keyword?: string;
  description?: string;
  youtubeUrl?: string;
}

export interface GeneratedResult {
  platform: Platform;
  keyword?: string;
  hashtags?: string[];
  keywords?: string[];
  suggestions?: string[];
  relatedTopics?: string[];
  titleIdeas?: string[];
  tags?: string[];
  generatedAt?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  content: string;
  platform: Platform;
  keyword: string;
  hashtags: string[];
  relatedPosts: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TrendingTopic {
  keyword: string;
  platform: Platform;
  searchCount: number;
  lastSearched: string;
}
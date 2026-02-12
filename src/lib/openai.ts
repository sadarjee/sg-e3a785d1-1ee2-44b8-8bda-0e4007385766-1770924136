import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export interface AIHashtagRequest {
  keyword: string;
  description?: string;
  platform: "instagram" | "youtube" | "facebook";
  count?: number;
}

export interface AIHashtagResponse {
  hashtags?: string[];
  keywords?: string[];
  titleIdeas?: string[];
  tags?: string[];
  error?: string;
}

/**
 * Generate Instagram hashtags using OpenAI
 */
export async function generateInstagramHashtags(
  keyword: string,
  description?: string,
  count: number = 30
): Promise<string[]> {
  try {
    const prompt = `Generate ${count} highly effective Instagram hashtags for the topic: "${keyword}"${
      description ? `\nAdditional context: ${description}` : ""
    }

Requirements:
- Mix of popular, moderately popular, and niche hashtags
- Relevant to the topic
- No duplicates
- Include trending variations
- Return ONLY the hashtags, one per line, with # symbol

Format:
#hashtag1
#hashtag2
...`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert social media marketing specialist who generates highly effective, relevant hashtags for maximum reach and engagement.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 800,
    });

    const content = completion.choices[0]?.message?.content || "";
    const hashtags = content
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("#"))
      .map((tag) => tag.replace(/^#/, ""))
      .filter((tag) => tag.length > 0);

    return hashtags.slice(0, count);
  } catch (error) {
    console.error("OpenAI Instagram hashtags error:", error);
    throw new Error("Failed to generate Instagram hashtags with AI");
  }
}

/**
 * Generate YouTube keywords and title ideas using OpenAI
 */
export async function generateYouTubeKeywords(
  keyword: string,
  description?: string,
  videoUrl?: string
): Promise<{
  keywords: string[];
  titleIdeas: string[];
  tags: string[];
}> {
  try {
    const prompt = `Generate YouTube SEO optimization for the topic: "${keyword}"${
      description ? `\nVideo description: ${description}` : ""
    }${videoUrl ? `\nVideo URL: ${videoUrl}` : ""}

Provide:
1. 15 long-tail keywords (phrases people actually search for)
2. 5 compelling video title ideas (under 60 characters, clickable but not clickbait)
3. 20 relevant tags for YouTube

Format your response EXACTLY like this:
KEYWORDS:
keyword 1
keyword 2
...

TITLES:
Title 1
Title 2
...

TAGS:
tag1
tag2
...`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a YouTube SEO expert who helps creators optimize their videos for maximum discoverability and views.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1200,
    });

    const content = completion.choices[0]?.message?.content || "";

    // Parse the response
    const keywordsMatch = content.match(/KEYWORDS:(.*?)(?=TITLES:|$)/s);
    const titlesMatch = content.match(/TITLES:(.*?)(?=TAGS:|$)/s);
    const tagsMatch = content.match(/TAGS:(.*?)$/s);

    const keywords = keywordsMatch
      ? keywordsMatch[1]
          .split("\n")
          .map((k) => k.trim())
          .filter((k) => k.length > 0 && !k.startsWith("TITLES") && !k.startsWith("TAGS"))
      : [];

    const titleIdeas = titlesMatch
      ? titlesMatch[1]
          .split("\n")
          .map((t) => t.trim())
          .filter((t) => t.length > 0 && !t.startsWith("TAGS"))
      : [];

    const tags = tagsMatch
      ? tagsMatch[1]
          .split("\n")
          .map((t) => t.trim())
          .filter((t) => t.length > 0)
      : [];

    return {
      keywords: keywords.slice(0, 15),
      titleIdeas: titleIdeas.slice(0, 5),
      tags: tags.slice(0, 20),
    };
  } catch (error) {
    console.error("OpenAI YouTube keywords error:", error);
    throw new Error("Failed to generate YouTube keywords with AI");
  }
}

/**
 * Generate Facebook hashtags and keywords using OpenAI
 */
export async function generateFacebookHashtags(
  keyword: string,
  description?: string,
  count: number = 20
): Promise<{ hashtags: string[]; keywords: string[] }> {
  try {
    const prompt = `Generate Facebook marketing content for the topic: "${keyword}"${
      description ? `\nAdditional context: ${description}` : ""
    }

Provide:
1. ${count} relevant Facebook hashtags (mix of popular and niche)
2. 10 engagement-focused keywords/phrases that work well on Facebook

Format your response EXACTLY like this:
HASHTAGS:
#hashtag1
#hashtag2
...

KEYWORDS:
keyword 1
keyword 2
...`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a Facebook marketing expert who creates engaging hashtags and keywords that drive reach and engagement.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 800,
    });

    const content = completion.choices[0]?.message?.content || "";

    // Parse the response
    const hashtagsMatch = content.match(/HASHTAGS:(.*?)(?=KEYWORDS:|$)/s);
    const keywordsMatch = content.match(/KEYWORDS:(.*?)$/s);

    const hashtags = hashtagsMatch
      ? hashtagsMatch[1]
          .split("\n")
          .map((h) => h.trim())
          .filter((h) => h.startsWith("#"))
          .map((h) => h.replace(/^#/, ""))
          .filter((h) => h.length > 0)
      : [];

    const keywords = keywordsMatch
      ? keywordsMatch[1]
          .split("\n")
          .map((k) => k.trim())
          .filter((k) => k.length > 0)
      : [];

    return {
      hashtags: hashtags.slice(0, count),
      keywords: keywords.slice(0, 10),
    };
  } catch (error) {
    console.error("OpenAI Facebook hashtags error:", error);
    throw new Error("Failed to generate Facebook hashtags with AI");
  }
}

/**
 * Generate blog content using OpenAI
 */
export async function generateBlogContent(
  keyword: string,
  platform: string,
  hashtags: string[],
  relatedTopics: string[]
): Promise<{
  title: string;
  metaDescription: string;
  content: string;
  relatedKeywords: string[];
  faqs: Array<{ question: string; answer: string }>;
}> {
  try {
    const relatedContext = relatedTopics.length > 0 
      ? `\n\nRelated topics to reference: ${relatedTopics.join(", ")}`
      : "";
    
    const hashtagContext = hashtags.length > 0
      ? `\n\nTop hashtags/keywords: ${hashtags.slice(0, 10).join(", ")}`
      : "";

    const prompt = `Write an SEO-optimized blog post about "${platform} hashtags for ${keyword}".${hashtagContext}${relatedContext}

Requirements:
- SEO title under 60 characters
- Meta description under 155 characters
- Helpful, original content (1500-2500 words)
- Include H2 and H3 subheadings
- Natural keyword usage
- 5 FAQ questions with answers
- 10 related keywords for SEO
- No fluff or filler content

Format your response EXACTLY like this:
TITLE: Your SEO title here

META: Your meta description here

CONTENT:
Your blog content here with H2 and H3 headings...

KEYWORDS:
keyword 1
keyword 2
...

FAQS:
Q: Question 1?
A: Answer 1

Q: Question 2?
A: Answer 2
...`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert SEO content writer who creates high-quality, informative blog posts that rank well in search engines.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const content = completion.choices[0]?.message?.content || "";

    // Parse the response
    const titleMatch = content.match(/TITLE:\s*(.+)/);
    const metaMatch = content.match(/META:\s*(.+)/);
    const contentMatch = content.match(/CONTENT:(.*?)(?=KEYWORDS:|FAQS:|$)/s);
    const keywordsMatch = content.match(/KEYWORDS:(.*?)(?=FAQS:|$)/s);
    const faqsMatch = content.match(/FAQS:(.*?)$/s);

    const title = titleMatch ? titleMatch[1].trim() : `${platform} Hashtags for ${keyword}`;
    const metaDescription = metaMatch
      ? metaMatch[1].trim()
      : `Discover the best ${platform} hashtags for ${keyword}. Free tool with instant results.`;
    const blogContent = contentMatch ? contentMatch[1].trim() : "";

    // Parse related keywords
    const relatedKeywords: string[] = [];
    if (keywordsMatch) {
      const keywordText = keywordsMatch[1];
      const keywords = keywordText
        .split("\n")
        .map((k) => k.trim())
        .filter((k) => k.length > 0 && !k.startsWith("FAQS"));
      relatedKeywords.push(...keywords);
    }

    // Parse FAQs
    const faqs: Array<{ question: string; answer: string }> = [];
    if (faqsMatch) {
      const faqText = faqsMatch[1];
      const faqPairs = faqText.split(/Q:/g).filter((q) => q.trim());

      for (const pair of faqPairs) {
        const [question, ...answerParts] = pair.split(/A:/);
        if (question && answerParts.length > 0) {
          faqs.push({
            question: question.trim().replace(/\?$/, "") + "?",
            answer: answerParts.join("A:").trim(),
          });
        }
      }
    }

    return {
      title,
      metaDescription,
      content: blogContent,
      relatedKeywords: relatedKeywords.slice(0, 10),
      faqs: faqs.slice(0, 5),
    };
  } catch (error) {
    console.error("OpenAI blog content error:", error);
    throw new Error("Failed to generate blog content with AI");
  }
}

export default openai;
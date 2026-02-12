import { BlogPost, Platform, FAQItem } from "@/types";

export function generateSlug(keyword: string, platform: Platform): string {
  const cleanKeyword = keyword
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
  
  return `${platform}-hashtags-for-${cleanKeyword}`;
}

function generateFAQs(keyword: string, platform: Platform): FAQItem[] {
  const platformName = platform.charAt(0).toUpperCase() + platform.slice(1);
  
  return [
    {
      question: `What are the best ${platformName} hashtags for ${keyword}?`,
      answer: `The best ${platformName} hashtags for ${keyword} include a mix of broad reach hashtags, niche-specific tags, and trending variations. Use our generator to find optimized hashtags that match your content and target audience.`
    },
    {
      question: `How many hashtags should I use for ${keyword} on ${platformName}?`,
      answer: platform === "instagram" 
        ? `For Instagram, use 20-30 hashtags for maximum reach. Mix popular hashtags with niche-specific ones for ${keyword} to reach both broad and targeted audiences.`
        : platform === "youtube"
        ? `For YouTube, use 10-15 relevant tags and keywords. Focus on long-tail keywords related to ${keyword} for better SEO and discoverability.`
        : `For Facebook, use 3-5 highly relevant hashtags. Focus on engagement-driven hashtags for ${keyword} rather than quantity.`
    },
    {
      question: `Can I use the same hashtags for different ${keyword} posts?`,
      answer: `While you can reuse effective hashtags, it's better to vary your hashtag strategy. Mix core hashtags for ${keyword} with post-specific variations to avoid being flagged as spam and to reach different audience segments.`
    },
    {
      question: `How do I find trending hashtags for ${keyword}?`,
      answer: `Use our hashtag generator to discover trending and popular hashtags for ${keyword}. We analyze current trends and engagement patterns to suggest hashtags that will maximize your reach on ${platformName}.`
    },
    {
      question: `Should I create my own branded hashtag for ${keyword}?`,
      answer: `Yes! Creating a unique branded hashtag for ${keyword} helps build community and makes your content easily discoverable. Combine it with popular hashtags to maximize reach while building brand identity.`
    }
  ];
}

function generateBlogContent(keyword: string, platform: Platform, hashtags: string[]): string {
  const platformName = platform.charAt(0).toUpperCase() + platform.slice(1);
  
  return `
Are you looking to maximize your ${platformName} reach with the perfect hashtags for ${keyword}? Finding the right hashtags can dramatically increase your visibility, engagement, and follower growth. This comprehensive guide provides you with the best ${keyword} hashtags for ${platformName} in 2026.

## Why Hashtags Matter for ${keyword}

Hashtags are essential for content discovery on ${platformName}. When you use relevant hashtags for ${keyword}, you:

- Increase your content's visibility to target audiences
- Boost engagement rates by reaching interested users
- Build community around your ${keyword} content
- Improve your chances of appearing in trending sections
- Connect with influencers and brands in your niche

## Top ${platformName} Hashtags for ${keyword}

Here are the most effective hashtags to use for ${keyword} content on ${platformName}:

${hashtags.slice(0, 20).map(tag => `- ${tag}`).join("\n")}

## How to Use ${keyword} Hashtags Effectively

### 1. Mix Broad and Niche Hashtags

Combine popular hashtags with niche-specific ones for ${keyword}. This strategy helps you reach both large audiences and targeted communities interested in your specific content.

### 2. Research Your Competition

Look at what hashtags successful creators use for ${keyword} content. Analyze which combinations generate the most engagement and adapt them to your strategy.

### 3. Create a Branded Hashtag

Develop a unique hashtag for your ${keyword} content. This helps build brand recognition and makes it easy for your audience to find all your related posts.

### 4. Test and Optimize

Track which hashtags perform best for your ${keyword} content. Use analytics to refine your strategy and focus on tags that drive the most engagement.

${platform === "instagram" ? `
## Instagram-Specific Tips for ${keyword}

- Use all 30 hashtags allowed in your posts
- Mix hashtags in your caption and first comment
- Use Stories hashtags to increase visibility
- Participate in hashtag challenges related to ${keyword}
- Update your hashtag strategy monthly based on trends
` : platform === "youtube" ? `
## YouTube SEO Best Practices for ${keyword}

- Include primary keywords in your video title
- Use 10-15 relevant tags maximum
- Add ${keyword} variations in your description
- Create custom thumbnails with text overlays
- Optimize your video transcript for search
` : `
## Facebook Engagement Strategies for ${keyword}

- Use 3-5 highly relevant hashtags per post
- Focus on community-building hashtags
- Engage with other posts using ${keyword} hashtags
- Join Facebook groups related to ${keyword}
- Post consistently to build momentum
`}

## Common Mistakes to Avoid

### Using Banned or Broken Hashtags

Some hashtags for ${keyword} might be shadowbanned or broken. Always verify your hashtags are active and not flagged for spam before using them.

### Overusing Irrelevant Hashtags

Stay focused on hashtags directly related to ${keyword} and your content. Using irrelevant hashtags can hurt your reach and credibility.

### Ignoring Analytics

Monitor which ${keyword} hashtags drive the most engagement. Adjust your strategy based on performance data to continuously improve results.

## Trending ${keyword} Hashtags in 2026

Stay updated with the latest trending hashtags for ${keyword}:

${hashtags.slice(20, 30).map(tag => `- ${tag}`).join("\n")}

## Conclusion

Using the right hashtags for ${keyword} on ${platformName} is crucial for growing your audience and increasing engagement. Remember to:

- Mix popular and niche hashtags
- Test different combinations
- Monitor your analytics
- Stay updated with trends
- Engage authentically with your audience

Use our free hashtag generator to discover more optimized hashtags for ${keyword} and other topics. Generate fresh hashtag combinations anytime to keep your content strategy effective and up-to-date.

**Ready to boost your ${platformName} presence?** Try our hashtag generator now and start growing your audience with data-driven hashtag strategies for ${keyword}.
  `.trim();
}

export function generateBlogPost(
  keyword: string,
  platform: Platform,
  hashtags: string[],
  relatedTopics: string[]
): BlogPost {
  const slug = generateSlug(keyword, platform);
  const platformName = platform.charAt(0).toUpperCase() + platform.slice(1);
  const title = `Best ${platformName} Hashtags for ${keyword} | 2026 Guide`;
  const metaDescription = `Discover the top ${platformName} hashtags for ${keyword}. Free generator with 30+ optimized hashtags to boost your reach and engagement in 2026.`;
  const content = generateBlogContent(keyword, platform, hashtags);
  const relatedPosts = relatedTopics.map(topic => generateSlug(topic, platform));
  
  return {
    slug,
    title,
    metaDescription,
    content,
    platform,
    keyword,
    hashtags,
    relatedPosts,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export function generateBlogPostFAQs(keyword: string, platform: Platform): FAQItem[] {
  return generateFAQs(keyword, platform);
}
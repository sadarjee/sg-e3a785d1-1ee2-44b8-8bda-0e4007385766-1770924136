import type { NextApiRequest, NextApiResponse } from "next";
import { GenerateRequest, GeneratedResult } from "@/types";
import { generateHashtags } from "@/lib/hashtagGenerator";
import {
  generateInstagramHashtags,
  generateYouTubeKeywords,
  generateFacebookHashtags,
} from "@/lib/openai";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<GeneratedResult | { error: string }>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { keyword, description, platform, youtubeUrl }: GenerateRequest = req.body;

    if (!keyword || !platform) {
      return res.status(400).json({ error: "Keyword and platform are required" });
    }

    const useAI = !!process.env.OPENAI_API_KEY;

    let result: GeneratedResult;

    if (useAI) {
      // Use OpenAI for generation
      try {
        if (platform === "instagram") {
          const hashtags = await generateInstagramHashtags(keyword, description, 30);
          result = {
            platform,
            keyword,
            hashtags,
            generatedAt: new Date().toISOString(),
          };
        } else if (platform === "youtube") {
          const { keywords, titleIdeas, tags } = await generateYouTubeKeywords(
            keyword,
            description,
            youtubeUrl
          );
          result = {
            platform,
            keyword,
            keywords,
            titleIdeas,
            tags,
            generatedAt: new Date().toISOString(),
          };
        } else if (platform === "facebook") {
          const { hashtags, keywords } = await generateFacebookHashtags(keyword, description, 20);
          result = {
            platform,
            keyword,
            hashtags,
            keywords,
            generatedAt: new Date().toISOString(),
          };
        } else {
          return res.status(400).json({ error: "Invalid platform" });
        }
      } catch (aiError) {
        console.error("AI generation failed, falling back to local:", aiError);
        // Fallback to local generation if AI fails
        result = generateHashtags(keyword, platform, description, youtubeUrl || "");
      }
    } else {
      // Use local generation
      result = generateHashtags(keyword, platform, description, youtubeUrl || "");
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error("Generation error:", error);
    return res.status(500).json({ error: "Failed to generate hashtags" });
  }
}
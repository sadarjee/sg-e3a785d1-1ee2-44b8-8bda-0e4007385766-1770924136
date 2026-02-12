import type { NextApiRequest, NextApiResponse } from "next";

async function generateSinglePost(keyword: string, platform: "instagram" | "youtube" | "facebook") {
  try {
    const { generateAndSaveBlog } = await import("@/lib/blogAutomation");
    const result = await generateAndSaveBlog(keyword, platform);
    return result;
  } catch (error) {
    console.error("Error in generateSinglePost:", error);
    return null;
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
    const { keyword, platform } = req.body;

    if (!keyword || !platform) {
      return res.status(400).json({ 
        error: "Missing required fields: keyword and platform" 
      });
    }

    if (!["instagram", "youtube", "facebook"].includes(platform)) {
      return res.status(400).json({ 
        error: "Invalid platform. Must be instagram, youtube, or facebook" 
      });
    }

    console.log(`Generating blog post for keyword: "${keyword}", platform: ${platform}`);

    const post = await generateSinglePost(keyword, platform as "instagram" | "youtube" | "facebook");

    if (!post) {
      return res.status(500).json({ 
        error: "Failed to generate blog post" 
      });
    }

    return res.status(200).json({ 
      success: true,
      post: {
        id: post.id,
        title: post.title,
        slug: post.slug,
        platform: post.platform
      }
    });

  } catch (error) {
    console.error("Error generating blog post:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Internal server error"
    });
  }
}
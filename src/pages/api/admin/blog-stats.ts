import type { NextApiRequest, NextApiResponse } from "next";
import { getBlogGenerationStats, fixOrphanPages } from "@/lib/blogAutomation";

/**
 * Get blog statistics and health metrics
 * Protected endpoint - add authentication in production
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  
  try {
    const stats = await getBlogGenerationStats();
    const { findOrphanPosts } = await import("@/services/blogService");
    const orphans = await findOrphanPosts();
    
    return res.status(200).json({
      ...stats,
      orphans: orphans.map(o => ({
        slug: o.slug,
        title: o.title,
        keyword: o.keyword,
        platform: o.platform
      }))
    });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to get stats"
    });
  }
}
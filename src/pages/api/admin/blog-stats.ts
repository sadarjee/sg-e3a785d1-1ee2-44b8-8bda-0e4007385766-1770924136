import type { NextApiRequest, NextApiResponse } from "next";
import { getBlogStats, findOrphanPages } from "@/lib/blogAutomation";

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
    const stats = getBlogStats();
    const orphans = findOrphanPages();
    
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
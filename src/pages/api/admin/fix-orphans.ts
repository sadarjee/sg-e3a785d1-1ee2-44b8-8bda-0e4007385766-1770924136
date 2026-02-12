import type { NextApiRequest, NextApiResponse } from "next";
import { fixOrphanPages } from "@/lib/blogAutomation";

/**
 * Manually trigger orphan page fixing
 * Protected endpoint - add authentication in production
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  
  try {
    const fixed = fixOrphanPages();
    
    return res.status(200).json({
      success: true,
      orphansFixed: fixed
    });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to fix orphans"
    });
  }
}
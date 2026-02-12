import type { NextApiRequest, NextApiResponse } from "next";
import { runDailyBlogGeneration } from "@/lib/blogAutomation";

/**
 * Daily blog generation cron endpoint
 * 
 * This endpoint should be called once daily by a cron service like:
 * - Vercel Cron Jobs
 * - GitHub Actions
 * - External cron service (cron-job.org, EasyCron, etc.)
 * 
 * Security: Add authentication token in production
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  
  // Simple auth token check (add to .env.local in production)
  const authToken = req.headers.authorization?.replace("Bearer ", "");
  const expectedToken = process.env.CRON_SECRET_TOKEN;
  
  if (expectedToken && authToken !== expectedToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  
  try {
    console.log("Starting daily blog generation...");
    const result = await runDailyBlogGeneration();
    
    console.log(`Daily blog generation complete: ${result.success} posts generated, ${result.failed} failed, ${result.skipped} skipped`);
    
    return res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error("Daily blog generation failed:", error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
}
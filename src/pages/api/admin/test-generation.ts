import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    console.log("🧪 Testing blog auto-generation system...");

    const { runDailyBlogGeneration } = await import("@/lib/blogAutomation");
    
    // Generate just 2 test posts instead of 10
    const result = await runDailyBlogGeneration(2);

    console.log("✅ Test generation complete:", result);

    return res.status(200).json({
      success: true,
      message: `Successfully generated ${result.success} test blog posts`,
      details: result
    });

  } catch (error) {
    console.error("❌ Test generation failed:", error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
}
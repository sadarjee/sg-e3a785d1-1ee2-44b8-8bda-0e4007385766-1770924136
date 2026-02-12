import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/integrations/supabase/client";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { token } = req.query;

    if (!token || typeof token !== "string") {
      return res.status(400).json({ 
        valid: false,
        error: "Token is required" 
      });
    }

    // Check if token exists and is not expired
    const { data, error } = await supabase
      .from("admin_password_resets")
      .select("*")
      .eq("token", token)
      .eq("used", false)
      .gt("expires_at", new Date().toISOString())
      .single();

    if (error || !data) {
      return res.status(400).json({ 
        valid: false,
        error: "Invalid or expired reset token" 
      });
    }

    return res.status(200).json({ 
      valid: true,
      message: "Token is valid" 
    });

  } catch (error) {
    console.error("Verify token error:", error);
    return res.status(500).json({ 
      valid: false,
      error: "Failed to verify token" 
    });
  }
}
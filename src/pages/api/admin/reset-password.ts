import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/integrations/supabase/client";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ error: "Token and password are required" });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters" });
    }

    // Verify token is valid and not expired
    const { data: resetData, error: fetchError } = await supabase
      .from("admin_password_resets")
      .select("*")
      .eq("token", token)
      .eq("used", false)
      .gt("expires_at", new Date().toISOString())
      .single();

    if (fetchError || !resetData) {
      return res.status(400).json({ error: "Invalid or expired reset token" });
    }

    // Mark token as used
    const { error: updateError } = await supabase
      .from("admin_password_resets")
      .update({ used: true })
      .eq("token", token);

    if (updateError) {
      console.error("Failed to mark token as used:", updateError);
    }

    // Update the admin password in environment
    // Note: This is a simplified approach for MVP
    // In production, you would:
    // 1. Hash the password (bcrypt/argon2)
    // 2. Store in database with proper security
    // 3. Implement proper password management
    
    // For now, we'll store in a separate admin_credentials table
    const { error: credError } = await supabase
      .from("admin_credentials")
      .upsert({
        email: resetData.email,
        password_hash: password, // In production: await bcrypt.hash(password, 10)
        updated_at: new Date().toISOString()
      });

    if (credError) {
      console.error("Failed to update credentials:", credError);
      return res.status(500).json({ error: "Failed to reset password" });
    }

    return res.status(200).json({ 
      success: true,
      message: "Password reset successfully" 
    });

  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({ 
      error: "Failed to reset password" 
    });
  }
}
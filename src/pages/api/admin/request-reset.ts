import type { NextApiRequest, NextApiResponse } from "next";
import crypto from "crypto";
import { supabase } from "@/integrations/supabase/client";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Verify this is the admin email
    const adminEmail = process.env.ADMIN_EMAIL;
    
    if (!adminEmail) {
      return res.status(500).json({ error: "Admin email not configured" });
    }

    if (email.toLowerCase() !== adminEmail.toLowerCase()) {
      // For security, don't reveal if email exists or not
      // Return success anyway to prevent email enumeration
      return res.status(200).json({ 
        success: true,
        message: "If this email is registered, a reset link has been sent" 
      });
    }

    // Generate secure reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    // Save token to database
    const { error: dbError } = await supabase
      .from("admin_password_resets")
      .insert({
        email: adminEmail,
        token: resetToken,
        expires_at: resetTokenExpiry.toISOString(),
        used: false
      });

    if (dbError) {
      console.error("Database error:", dbError);
      return res.status(500).json({ error: "Failed to create reset token" });
    }

    // Get the base URL for the reset link
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 
                    `https://${req.headers.host}` || 
                    "http://localhost:3000";
    
    const resetUrl = `${baseUrl}/admin/reset-password?token=${resetToken}`;

    // Send email via Supabase Edge Function or external email service
    try {
      const { error: emailError } = await supabase.functions.invoke("send-reset-email", {
        body: {
          to: adminEmail,
          resetUrl: resetUrl,
          expiresIn: "1 hour"
        }
      });

      if (emailError) {
        console.error("Email sending error:", emailError);
        // Don't fail the request - token is saved, user can try later
      }
    } catch (emailErr) {
      console.error("Email service error:", emailErr);
      // Continue - token is saved
    }

    return res.status(200).json({ 
      success: true,
      message: "Password reset email sent",
      // In development, include the reset URL for testing
      ...(process.env.NODE_ENV === "development" && { resetUrl })
    });

  } catch (error) {
    console.error("Request reset error:", error);
    return res.status(500).json({ 
      error: "Failed to process reset request" 
    });
  }
}
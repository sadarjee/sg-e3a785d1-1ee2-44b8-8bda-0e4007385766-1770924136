import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { username, password } = req.body;

  // Hardcoded admin credentials
  // TODO: Move to environment variables for production
  const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    // Set a simple session cookie (expires in 24 hours)
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    res.setHeader(
      "Set-Cookie",
      `admin_session=authenticated; Path=/; HttpOnly; SameSite=Strict; Expires=${expiresAt.toUTCString()}`
    );

    return res.status(200).json({ 
      success: true,
      message: "Login successful"
    });
  }

  return res.status(401).json({ 
    success: false,
    error: "Invalid credentials" 
  });
}
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { admin_session } = req.cookies;

  if (admin_session === "authenticated") {
    return res.status(200).json({ 
      authenticated: true 
    });
  }

  return res.status(401).json({ 
    authenticated: false 
  });
}
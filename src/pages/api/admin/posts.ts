import type { NextApiRequest, NextApiResponse } from "next";
import {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  bulkUpdateStatus
} from "@/services/blogService";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // GET - List posts with filters
    if (req.method === "GET") {
      const { status, platform, search, limit, offset } = req.query;

      const filters = {
        status: status as "draft" | "published" | "archived" | undefined,
        platform: platform as "instagram" | "youtube" | "facebook" | undefined,
        search: search as string | undefined,
        limit: limit ? parseInt(limit as string) : 50,
        offset: offset ? parseInt(offset as string) : 0
      };

      const result = await getBlogPosts(filters);
      return res.status(200).json(result);
    }

    // POST - Create new post
    if (req.method === "POST") {
      const post = await createBlogPost(req.body);
      return res.status(201).json(post);
    }

    // PUT - Update post
    if (req.method === "PUT") {
      const { id, ...updates } = req.body;
      
      if (!id) {
        return res.status(400).json({ error: "Post ID is required" });
      }

      const post = await updateBlogPost(id, updates);
      return res.status(200).json(post);
    }

    // DELETE - Delete post
    if (req.method === "DELETE") {
      const { id } = req.query;

      if (!id || typeof id !== "string") {
        return res.status(400).json({ error: "Post ID is required" });
      }

      await deleteBlogPost(id);
      return res.status(204).end();
    }

    // PATCH - Bulk operations
    if (req.method === "PATCH") {
      const { action, ids, status } = req.body;

      if (action === "bulk-status" && ids && status) {
        await bulkUpdateStatus(ids, status);
        return res.status(200).json({ success: true });
      }

      return res.status(400).json({ error: "Invalid bulk action" });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Internal server error"
    });
  }
}
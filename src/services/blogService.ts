import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];
type BlogPostInsert = Database["public"]["Tables"]["blog_posts"]["Insert"];
type BlogPostUpdate = Database["public"]["Tables"]["blog_posts"]["Update"];

export interface BlogListFilters {
  status?: "draft" | "published" | "archived";
  platform?: "instagram" | "youtube" | "facebook";
  search?: string;
  limit?: number;
  offset?: number;
}

export interface BlogStats {
  totalPosts: number;
  draftPosts: number;
  publishedPosts: number;
  archivedPosts: number;
  postsByPlatform: {
    instagram: number;
    youtube: number;
    facebook: number;
  };
  orphanPosts: number;
  averageWordCount: number;
  totalViews: number;
}

// Fetch all blog posts with filters
export async function getBlogPosts(filters: BlogListFilters = {}) {
  let query = supabase
    .from("blog_posts")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (filters.status) {
    query = query.eq("status", filters.status);
  }

  if (filters.platform) {
    query = query.eq("platform", filters.platform);
  }

  if (filters.search) {
    query = query.or(`title.ilike.%${filters.search}%,keyword.ilike.%${filters.search}%`);
  }

  if (filters.limit) {
    query = query.limit(filters.limit);
  }

  if (filters.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error("Error fetching blog posts:", error);
    throw error;
  }

  return { posts: data || [], total: count || 0 };
}

// Get single blog post by slug
export async function getBlogPostBySlug(slug: string) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }

  // Increment view count
  if (data) {
    await incrementViewCount(data.id);
  }

  return data;
}

// Get blog post by ID (admin)
export async function getBlogPostById(id: string) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching blog post:", error);
    throw error;
  }

  return data;
}

// Create new blog post
export async function createBlogPost(post: BlogPostInsert) {
  const { data, error } = await supabase
    .from("blog_posts")
    .insert(post)
    .select()
    .single();

  if (error) {
    console.error("Error creating blog post:", error);
    throw error;
  }

  return data;
}

// Update blog post
export async function updateBlogPost(id: string, updates: BlogPostUpdate) {
  const { data, error } = await supabase
    .from("blog_posts")
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating blog post:", error);
    throw error;
  }

  return data;
}

// Delete blog post
export async function deleteBlogPost(id: string) {
  const { error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting blog post:", error);
    throw error;
  }

  return true;
}

// Bulk update status
export async function bulkUpdateStatus(ids: string[], status: "draft" | "published" | "archived") {
  const { error } = await supabase
    .from("blog_posts")
    .update({ status, updated_at: new Date().toISOString() })
    .in("id", ids);

  if (error) {
    console.error("Error bulk updating posts:", error);
    throw error;
  }

  return true;
}

// Increment view count
export async function incrementViewCount(id: string) {
  const { error } = await supabase.rpc("increment_view_count", { post_id: id });

  if (error) {
    console.error("Error incrementing view count:", error);
  }
}

// Get blog generation statistics
export async function getBlogStats() {
  try {
    const { data: posts, error } = await supabase
      .from("blog_posts")
      .select("status, platform, view_count, internal_links");

    if (error) throw error;

    const stats = {
      totalPosts: posts?.length || 0,
      publishedPosts: posts?.filter(p => p.status === "published").length || 0,
      draftPosts: posts?.filter(p => p.status === "draft").length || 0,
      archivedPosts: posts?.filter(p => p.status === "archived").length || 0,
      totalViews: posts?.reduce((sum, p) => sum + (p.view_count || 0), 0) || 0,
      orphanPosts: posts?.filter(p => !p.internal_links || (Array.isArray(p.internal_links) && p.internal_links.length === 0)).length || 0,
      averageWordCount: 0, // Placeholder as we don't fetch content for stats
      postsByPlatform: {
        instagram: posts?.filter(p => p.platform === "instagram").length || 0,
        youtube: posts?.filter(p => p.platform === "youtube").length || 0,
        facebook: posts?.filter(p => p.platform === "facebook").length || 0,
        general: posts?.filter(p => p.platform === "general").length || 0
      }
    };

    return stats;
  } catch (error) {
    console.error("Error getting blog stats:", error);
    throw error;
  }
}

// Find orphan posts (no internal links)
export async function findOrphanPosts() {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, slug, title, keyword, platform")
    .eq("status", "published")
    .is("internal_links", null);

  if (error) {
    console.error("Error finding orphan posts:", error);
    throw error;
  }

  return data || [];
}

// Get related posts for internal linking
export async function getRelatedPosts(keyword: string, platform: string, excludeId?: string, limit = 5) {
  let query = supabase
    .from("blog_posts")
    .select("id, slug, title, keyword")
    .eq("status", "published")
    .eq("platform", platform)
    .limit(limit);

  if (excludeId) {
    query = query.neq("id", excludeId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching related posts:", error);
    return [];
  }

  return data || [];
}

// Search posts by keyword similarity
export async function searchPostsByKeyword(keyword: string, limit = 10) {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, slug, title, keyword, platform")
    .eq("status", "published")
    .ilike("keyword", `%${keyword}%`)
    .limit(limit);

  if (error) {
    console.error("Error searching posts:", error);
    return [];
  }

  return data || [];
}
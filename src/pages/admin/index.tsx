import React, { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { 
  FileText, 
  Edit, 
  Trash2, 
  Eye, 
  Search, 
  Filter,
  TrendingUp,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Hash,
  Link as LinkIcon,
  Loader2,
  Plus,
  Sparkles,
  TestTube
} from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];

interface BlogStats {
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

export default function AdminDashboard() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    archivedPosts: 0,
    totalViews: 0,
    orphanPosts: 0,
    averageWordCount: 0,
    postsByPlatform: {
      instagram: 0,
      youtube: 0,
      facebook: 0,
      general: 0
    }
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [manualGenForm, setManualGenForm] = useState({
    keyword: "",
    platform: "instagram" as "instagram" | "youtube" | "facebook"
  });

  useEffect(() => {
    fetchPosts();
    fetchStats();
  }, [statusFilter, platformFilter]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (statusFilter !== "all") params.append("status", statusFilter);
      if (platformFilter !== "all") params.append("platform", platformFilter);
      if (searchTerm) params.append("search", searchTerm);

      const response = await fetch(`/api/admin/posts?${params}`);
      const data = await response.json();
      
      setPosts(data.posts || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/blog-stats");
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleSearch = () => {
    fetchPosts();
  };

  const handleBulkAction = async (action: string) => {
    if (selectedPosts.length === 0) return;

    try {
      await fetch("/api/admin/posts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bulk-status",
          ids: selectedPosts,
          status: action
        })
      });

      setSelectedPosts([]);
      fetchPosts();
      fetchStats();
    } catch (error) {
      console.error("Error performing bulk action:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      await fetch(`/api/admin/posts?id=${id}`, { method: "DELETE" });
      fetchPosts();
      fetchStats();
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const toggleSelectPost = (id: string) => {
    setSelectedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      published: "default",
      draft: "secondary",
      archived: "outline"
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const handleManualGenerate = async () => {
    if (!manualGenForm.keyword.trim()) {
      alert("Please enter a keyword");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/admin/generate-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keyword: manualGenForm.keyword.trim(),
          platform: manualGenForm.platform
        })
      });

      const data = await response.json();

      if (data.success) {
        alert(`✅ Blog post created successfully!\n\nTitle: ${data.post.title}\nSlug: ${data.post.slug}`);
        setManualGenForm({ keyword: "", platform: "instagram" });
        fetchPosts();
        fetchStats();
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Error generating post:", error);
      alert("Failed to generate post. Check console for details.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTestGeneration = async () => {
    if (!confirm("This will generate 2 test blog posts. Continue?")) {
      return;
    }

    setIsTesting(true);
    try {
      const response = await fetch("/api/admin/test-generation", {
        method: "POST"
      });

      const data = await response.json();

      if (data.success) {
        alert(`✅ ${data.message}\n\nCheck the Posts tab to see the generated content.`);
        fetchPosts();
        fetchStats();
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Error testing generation:", error);
      alert("Failed to test generation. Check console for details.");
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="Admin Dashboard - ViralHashtagFinder"
        description="Manage blog posts, analytics, and content"
      />

      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Blog Management</h1>
              <p className="text-muted-foreground">Manage and optimize your content</p>
            </div>
            <Link href="/admin/new">
              <Button>
                <FileText className="mr-2 h-4 w-4" />
                New Post
              </Button>
            </Link>
          </div>

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalPosts}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.publishedPosts} published
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{(stats?.totalViews || 0).toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round((stats?.totalViews || 0) / (stats?.publishedPosts || 1))} avg/post
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Word Count</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{Math.round(stats.averageWordCount)}</div>
                  <p className="text-xs text-muted-foreground">
                    words per post
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Orphan Posts</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.orphanPosts}</div>
                  <p className="text-xs text-muted-foreground">
                    need internal links
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Manual Generation Card */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Manual Blog Post Generation
              </CardTitle>
              <CardDescription>
                Generate a blog post for a specific keyword and platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="keyword">Keyword or Topic</Label>
                  <Input
                    id="keyword"
                    placeholder="e.g., fitness motivation, vegan recipes, travel tips"
                    value={manualGenForm.keyword}
                    onChange={(e) => setManualGenForm({ ...manualGenForm, keyword: e.target.value })}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !isGenerating) {
                        handleManualGenerate();
                      }
                    }}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="platform">Platform</Label>
                  <Select
                    value={manualGenForm.platform}
                    onValueChange={(value: "instagram" | "youtube" | "facebook") => 
                      setManualGenForm({ ...manualGenForm, platform: value })
                    }
                  >
                    <SelectTrigger id="platform">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={handleManualGenerate}
                    disabled={isGenerating || !manualGenForm.keyword.trim()}
                    className="flex-1"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Blog Post
                      </>
                    )}
                  </Button>
                  <Button 
                    onClick={handleTestGeneration}
                    disabled={isTesting}
                    variant="outline"
                  >
                    {isTesting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Testing...
                      </>
                    ) : (
                      <>
                        <TestTube className="mr-2 h-4 w-4" />
                        Test Auto-Gen (2 posts)
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  💡 Tip: Use specific keywords for better SEO results. The post will be automatically optimized with hashtags, meta tags, and internal links.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Filters and Search */}
          <Card>
            <CardHeader>
              <CardTitle>Posts</CardTitle>
              <CardDescription>Filter and manage your blog posts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Search posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                    <Button onClick={handleSearch} variant="secondary">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={platformFilter} onValueChange={setPlatformFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Platform" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Platforms</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="facebook">Facebook</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Bulk Actions */}
              {selectedPosts.length > 0 && (
                <div className="flex gap-2 mb-4 p-4 bg-muted rounded-lg">
                  <span className="text-sm font-medium">{selectedPosts.length} selected</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction("published")}
                  >
                    Publish
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction("draft")}
                  >
                    Draft
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkAction("archived")}
                  >
                    Archive
                  </Button>
                </div>
              )}

              {/* Posts Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">
                        <input
                          type="checkbox"
                          checked={selectedPosts.length === posts.length && posts.length > 0}
                          onChange={(e) =>
                            setSelectedPosts(e.target.checked ? posts.map((p) => p.id) : [])
                          }
                        />
                      </TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Platform</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8">
                          Loading...
                        </TableCell>
                      </TableRow>
                    ) : posts.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8">
                          No posts found
                        </TableCell>
                      </TableRow>
                    ) : (
                      posts.map((post) => (
                        <TableRow key={post.id}>
                          <TableCell>
                            <input
                              type="checkbox"
                              checked={selectedPosts.includes(post.id)}
                              onChange={() => toggleSelectPost(post.id)}
                            />
                          </TableCell>
                          <TableCell className="font-medium">
                            <Link href={`/blog/${post.slug}`} className="hover:underline">
                              {post.title}
                            </Link>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{post.platform}</Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(post.status || "draft")}</TableCell>
                          <TableCell>{post.view_count || 0}</TableCell>
                          <TableCell>
                            {new Date(post.created_at || "").toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Link href={`/admin/edit/${post.id}`}>
                                <Button size="sm" variant="ghost">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </Link>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDelete(post.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
import React, { useState, useEffect } from "react";
import { SEO } from "@/components/SEO";
import { AdminLogin } from "@/components/AdminLogin";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  BarChart3,
  Eye,
  FileText,
  Calendar,
  Hash,
  Link as LinkIcon,
  Loader2,
  Plus,
  Sparkles,
  TestTube,
  LogOut,
  AlertCircle,
  Search,
  Edit,
  Trash2
} from "lucide-react";
import { getBlogStats, getBlogPosts, deleteBlogPost } from "@/services/blogService";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  platform: string;
  status: string;
  view_count: number;
  created_at: string;
}

interface BlogStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  archivedPosts: number;
  totalViews: number;
  averageWordCount: number;
  orphanPosts: number;
  postsByPlatform: {
    instagram: number;
    youtube: number;
    facebook: number;
    general: number;
  };
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState<BlogStats>({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    archivedPosts: 0,
    totalViews: 0,
    averageWordCount: 0,
    orphanPosts: 0,
    postsByPlatform: {
      instagram: 0,
      youtube: 0,
      facebook: 0,
      general: 0
    }
  });
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [generationMessage, setGenerationMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [manualGenForm, setManualGenForm] = useState({
    keyword: "",
    platform: "instagram" as "instagram" | "youtube" | "facebook"
  });

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/admin/verify");
      const data = await response.json();
      setIsAuthenticated(data.authenticated);
    } catch (error) {
      console.error("Auth check failed:", error);
      setIsAuthenticated(false);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleLogin = async (username: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();
      
      if (data.success) {
        setIsAuthenticated(true);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setIsAuthenticated(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Load data only when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const [statsResponse, postsResponse] = await Promise.all([
        getBlogStats(),
        getBlogPosts({})
      ]);
      setStats(statsResponse);
      setPosts(postsResponse.posts);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    loadDashboardData();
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
      loadDashboardData();
    } catch (error) {
      console.error("Error performing bulk action:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      await deleteBlogPost(id);
      loadDashboardData();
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
        loadDashboardData();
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
        loadDashboardData();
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

  // Show loading state while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  // Render admin dashboard if authenticated
  return (
    <>
      <SEO
        title="Admin Dashboard - ViralHashtagFinder"
        description="Manage blog posts and view analytics"
      />
      <div className="min-h-screen bg-background">
        <div className="border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground mt-1">Manage your blog content and analytics</p>
              </div>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
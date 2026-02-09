// src/pages/BookmarksPage.tsx
import { useEffect, useState } from "react";
import api  from "../api";
import PostCard from "../components/PostCard";
import SkeletonCard from "../components/SkeletonCard";

interface BookmarkItem {
  id: number;
  post: {
    id: number;
    title: string;
    content: string;
    user?: { name: string };
  };
}

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchBookmarks() {
    try {
      setLoading(true);
      const res = await api.get("/api/me");
      console.log(res.data)
      setBookmarks(res.data || []);
    } catch (err) {
      setError("Failed to load bookmarks");
    } finally {
      setLoading(false);
    }
  }

  async function unbookmark(postId: number) {
    try {
      await api.delete(`/api/${postId}/bookmark`);
      setBookmarks((prev) =>
        prev.filter((b) => b.post.id !== postId)
      );
    } catch {
      alert("Failed to remove bookmark");
    }
  }

  useEffect(() => {
    fetchBookmarks();
  }, []);

  return (
    <div className="min-h-screen bg-violet-50 p-6">
      <h1 className="text-2xl font-bold text-violet-700 mb-6">
        Your Bookmarked Posts
      </h1>

      {error && (
        <div className="bg-red-100 border-red-400 text-red-600 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="text-center text-gray-600">
           No bookmarks yet
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {bookmarks.map((b) => (
  <PostCard
    key={b.id}
    id={b.post.id}
    title={b.post.title}
    content={b.post.content}
    author={b.post.user?.name || "Unknown"}
    bookmarked={false} // This makes the icon violet!
    onBookmark={() => unbookmark(b.post.id)} 
  />
))}
        </div>
      )}
    </div>
  );
}

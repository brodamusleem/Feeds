import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/Auth";
import PostCard from "./PostCard";

interface Post {
  id: number;
  title: string;
  content: string;
  user: { id: number; name: string };
}

export default function Profile() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMyPosts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/post/me"); // backend returns only user's posts
      setPosts(res.data.posts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this post?")) return;
    await api.delete(`/post/${id}`);
    fetchMyPosts();
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  if (loading) return <div className="p-10 text-center text-violet-600">Loading your posts...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-violet-800">Your Posts</h1>

  {posts.map((post) => (
  <PostCard
    key={post.id}
    id={post.id}
    title={post.title}
    content={post.content}
    // Match the lowercase 'user' from the backend
    author={post.user?.name || "You"} 
    liked={false} 
    bookmarked={false}
    onLike={() => {}}
    onBookmark={() => {}}
    onDelete={handleDelete}
    onEdit={(id) => console.log("edit post", id)}
  />
))}
    </div>
  );
}

import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/Auth";
import PostCard from "./PostCard"; // Make sure the path is correct
import { CommentSection } from "../components/Comment";

interface Post {
  id: number;
  title: string;
  content: string;
  user: { id: number; name: string };
}

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/post");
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
    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <div className="p-10 text-center text-violet-600">Loading Feed...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-violet-800">Community Feed</h1>
      
      {posts.map((post) => (
        <div key={post.id} className="space-y-2">
          <PostCard
            id={post.id}
            title={post.title}
            content={post.content}
            author={post.user?.name || "Anonymous"}
            liked={true} 
            bookmarked={true}
            onLike={(id) => console.log("Liked", id)}
            onBookmark={(id) => console.log("Bookmarked", id)}
           
            onDelete={user?.id === post.user?.id ? handleDelete : undefined}
            onEdit={user?.id === post.user?.id ? (id) => console.log("Edit", id) : undefined}
          />
          
          
          <div className="ml-4 border-l-2 border-violet-100 pl-4">
            <CommentSection postId={post.id} user={user} />
          </div>
        </div>
      ))}
    </div>
  );
}
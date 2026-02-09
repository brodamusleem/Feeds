import { useEffect, useState } from "react";
import axios from "axios";
import { API, authHeader } from "../api";

interface Post {
  id: number;
  title: string;
  content: string;
  User?: { name: string };
}

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);

  async function load() {
    const res = await axios.get(`${API}/posts`);
    setPosts(res.data.rows);
  }

  async function like(id: number) {
    await axios.post(`${API}/${id}/like`, {}, { headers: authHeader() });
    load();
  }

  async function bookmark(id: number) {
    await axios.post(`${API}/${id}/bookmark`, {}, { headers: authHeader() });
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <h1 className="text-4xl font-bold text-center text-violet-700 py-6">
        Blog
      </h1>

      <div className="max-w-4xl mx-auto space-y-6">
        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-violet-50 border border-violet-200 rounded-xl p-6"
          >
            <h2 className="text-2xl text-violet-800 font-semibold">{p.title}</h2>
            <p className="text-violet-600 mt-2">{p.content}</p>

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => like(p.id)}
                className="px-4 py-2 rounded-lg bg-violet-600 text-white"
              >
                Like
              </button>

              <button
                onClick={() => bookmark(p.id)}
                className="px-4 py-2 rounded-lg bg-white border border-violet-600 text-violet-700"
              >
                Bookmark
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

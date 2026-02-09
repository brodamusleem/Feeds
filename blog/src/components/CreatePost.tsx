import { useState } from "react";
import api  from "../api";
import toast from "react-hot-toast";

export default function CreatePost() {
  const [title, setT] = useState("");
  const [content, setC] = useState("");

  async function submit(e: any) {
    e.preventDefault();
    try {
      await api.post("/post", { title, content });
      toast.success("Post created");
      setT("");
      setC("");
    } catch {
      toast.error("Failed to create");
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
      <input className="border p-2 w-full mb-3" placeholder="Title" value={title}
        onChange={(e) => setT(e.target.value)} />
      <textarea className="border p-2 w-full mb-3" placeholder="Content" value={content}
        onChange={(e) => setC(e.target.value)} />
      <button className="bg-violet-700 text-white w-full p-2 rounded">Publish</button>
    </form>
  );
}

import { useState } from "react"
import api from "../api"
import { useAuth } from "../context/Auth"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form)
      const token = res.data.token;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ email: form.email }));
      setUser({ email: form.email, id: res.data.user?.id, name: res.data.user?.name } as any)
      navigate("/")
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-violet-50">
      <form onSubmit={handleLogin} className=" flex flex-col  justify-center p-20 bg-white rounded-2xl shadow-lg space-y-4">
        <h1 className="text-2xl text-center font-bold text-violet-600">Login</h1>
        {error && <div className="border-red-500 border bg-red-200 text-red-700 rounded-2xl p-4">
          <span className="block sm:inline">{error}</span>
          </div>}
        <input
          type="email"
          placeholder="Email"
          className="flex-1 bg-violet-50 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-200"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="flex-1 bg-violet-50 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-200"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="w-full bg-violet-600 text-white py-3 rounded-lg">Login</button>
      </form>
    </div>
  );
};

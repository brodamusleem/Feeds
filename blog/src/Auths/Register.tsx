import { useState } from "react"
import api from "../api"
import { useAuth } from "../context/Auth"
import toast from "react-hot-toast"

export default function Login() {
  const { login } = useAuth();
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPass] = useState("")

  async function submit(e: any) {
    e.preventDefault()
    try {
      const res = await api.post("/auth/register", { name, email, password })
      login(res.data.token)
      toast.success("Logged in")
    } catch {
      toast.error("Invalid credentials")
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto flex flex-col justify-center p-14 mt-10 bg-white p-6 shadow rounded-xl">
      <h1 className='text-violet-700 text-3xl italic text-center font-bold'>Register</h1>
      <input className="flex-1 bg-violet-50 p-3 m-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-200"
          placeholder="Name"
        value={name} onChange={(e) => setName(e.target.value)} />
      <input className="flex-1 bg-violet-50 p-3 m-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-200"
        placeholder="Email"
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="flex-1 bg-violet-50 p-3 m-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-200"
       placeholder="Password" type="password"
        value={password} onChange={(e) => setPass(e.target.value)} />
      <button className="bg-violet-600 text-white m-3 w-full p-2 rounded">Register</button>
    </form>
  )
}

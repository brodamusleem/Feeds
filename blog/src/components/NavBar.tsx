import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Auth";

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // While loading user data, don't render links yet
  if (loading) return null;

  return (
    <nav className="bg-white shadow border-b border-violet-100 p-4 flex justify-between items-center">
      <Link to="/" className="text-violet-700 font-bold text-xl">
        Blog
      </Link>

      <div className="flex gap-4 items-center text-gray-700">
        {!user && (
          <>
            <Link to="/login" className="hover:text-violet-700">
              Login
            </Link>
            <Link to="/register" className="hover:text-violet-700">
              Register
            </Link>
          </>
        )}

        {user && (
          <>
            <Link to="/create" className="hover:text-violet-700">
              Create Post
            </Link>

            <Link to="/bookmarks" className="hover:text-violet-700">
              Bookmarks
            </Link>
            <Link to="/Profile" className="hover:text-violet-700">
              Profile
            </Link>

            <button
              onClick={handleLogout}
              className="text-red-500 font-semibold hover:opacity-80"
            >
              Logout
            </button>

            <span className="text-sm text-gray-500">{user.name}</span>
          </>
        )}
      </div>
    </nav>
  );
}

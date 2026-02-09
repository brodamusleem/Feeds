import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./components/Home";
import Login from "./Auths/Login";
import Register from "./Auths/Register";
import BookmarksPage from "./components/Bookmarks";
import CreatePost from "./components/CreatePost";
import PrivateRoute from "./components/PrivateRoute";
import { Toaster } from "react-hot-toast";
import Profile from "./components/Profile";

export default function App() {
  return (
    <>
      <Navbar />
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/bookmarks"
          element={
            <PrivateRoute>
              <BookmarksPage />
            </PrivateRoute>
          }
        />
<Route
  path="/Profile"
  element={
    <PrivateRoute>
      <Profile />
    </PrivateRoute>
  }
/>

        <Route
          path="/create"
          element={
            <PrivateRoute>
              <CreatePost />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

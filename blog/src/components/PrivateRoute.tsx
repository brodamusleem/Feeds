import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/Auth";

export default function PrivateRoute({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

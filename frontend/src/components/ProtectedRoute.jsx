import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { student, loading } = useAuth();

  if (loading) {
    return <div className="flex h-screen items-center justify-center text-navy-700">Loading...</div>;
  }
  if (!student) return <Navigate to="/login" replace />;
  return children;
}

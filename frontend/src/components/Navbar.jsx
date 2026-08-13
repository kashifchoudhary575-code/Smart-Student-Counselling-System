import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { student, loginWithGoogle, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-navy-800/10 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-gold-400">
            <GraduationCap size={18} />
          </span>
          <span className="font-display text-lg font-semibold text-navy-900">Rahnuma</span>
          <span className="hidden text-sm text-navy-700/60 sm:inline">| Smart Student Counselling</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-navy-800/80 hover:text-navy-900">Features</a>
          <a href="#gallery" className="text-sm text-navy-800/80 hover:text-navy-900">Campus Life</a>
          <a href="#faqs" className="text-sm text-navy-800/80 hover:text-navy-900">FAQs</a>
        </div>

        {student ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="rounded-full bg-navy-900 px-4 py-2 text-sm font-medium text-cream hover:bg-navy-800"
            >
              Dashboard
            </button>
            <button onClick={logout} className="text-sm text-navy-700/70 hover:text-navy-900">
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={loginWithGoogle}
            className="flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-sm font-medium text-cream shadow-lg shadow-navy-900/20 transition hover:bg-navy-800"
          >
            <LogIn size={16} />
            Continue with Google
          </button>
        )}
      </nav>
    </header>
  );
}

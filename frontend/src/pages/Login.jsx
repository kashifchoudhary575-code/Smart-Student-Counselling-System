import { GraduationCap, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link, useSearchParams } from "react-router-dom";

export default function Login() {
  const { loginWithGoogle } = useAuth();
  const [params] = useSearchParams();
  const error = params.get("error");

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 bg-grid-glow px-6">
      <div className="w-full max-w-sm rounded-2xl border border-cream/10 bg-navy-900 p-8 text-center card-elevated">
        <Link to="/" className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
          <GraduationCap size={22} />
        </Link>
        <h1 className="mt-5 font-display text-2xl font-semibold text-cream">Rahnuma mein khush aamdeed</h1>
        <p className="mt-2 text-sm text-cream/50">
          Apni Gmail se login karein aur AI counsellor se guidance lena shuru karein.
        </p>

        {error && (
          <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-300">
            Login fail ho gaya, please dobara try karein.
          </p>
        )}

        <button
          onClick={loginWithGoogle}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-navy-900 transition hover:bg-gold-400"
        >
          <LogIn size={16} /> Continue with Google
        </button>

        <p className="mt-6 text-xs text-cream/30">
          Login karke aap hamari Terms & Privacy Policy se agree karte hain.
        </p>
      </div>
    </div>
  );
}

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import adminApi from "../utils/adminApi";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await adminApi.post("/admin/login", form);
      localStorage.setItem("ssc_admin_token", data.token);
      navigate("/admin/panel");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 bg-grid-glow px-6">
      <div className="w-full max-w-sm rounded-2xl border border-cream/10 bg-navy-900 p-8 card-elevated">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
          <ShieldCheck size={22} />
        </div>
        <h1 className="mt-5 text-center font-display text-2xl font-semibold text-cream">Admin Panel</h1>
        <p className="mt-1 text-center text-sm text-cream/50">Sirf authorized admins ke liye</p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <input
            type="email"
            required
            placeholder="Admin Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-cream/10 bg-navy-800 px-4 py-2.5 text-sm text-cream outline-none focus:border-gold-500"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-lg border border-cream/10 bg-navy-800 px-4 py-2.5 text-sm text-cream outline-none focus:border-gold-500"
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            disabled={loading}
            className="w-full rounded-lg bg-gold-500 py-2.5 text-sm font-semibold text-navy-900 hover:bg-gold-400 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

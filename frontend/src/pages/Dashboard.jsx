import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import { Clock, User, Landmark, Wallet } from "lucide-react";

export default function Dashboard() {
  const { student } = useAuth();
  const [history, setHistory] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  const [profile, setProfile] = useState({ education_level: "", interest: "", city: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/chat/history").then((res) => setHistory(res.data.history || [])).catch(() => {});
    api.get("/universities").then((res) => setUniversities(res.data.universities || [])).catch(() => {});
    api.get("/scholarships").then((res) => setScholarships(res.data.scholarships || [])).catch(() => {});
    api.get("/students/profile").then((res) => {
      const s = res.data.student;
      setProfile({
        education_level: s.education_level || "",
        interest: s.interest || "",
        city: s.city || "",
      });
    }).catch(() => {});
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put("/students/profile", profile);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-50/40">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="font-display text-2xl font-semibold text-navy-900 md:text-3xl">
          Welcome, {student?.name?.split(" ")[0] || "Student"} 👋
        </h1>
        <p className="mt-1 text-navy-800/60">Apna sawal poochein ya niche apni profile update karein.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Chatbot */}
          <div className="lg:col-span-2">
            <Chatbot />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile */}
            <div className="rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated">
              <div className="mb-3 flex items-center gap-2 text-navy-900">
                <User size={16} /> <h3 className="font-display font-semibold">Profile</h3>
              </div>
              <form onSubmit={saveProfile} className="space-y-3">
                <select
                  value={profile.education_level}
                  onChange={(e) => setProfile({ ...profile, education_level: e.target.value })}
                  className="w-full rounded-lg border border-navy-800/15 px-3 py-2 text-sm"
                >
                  <option value="">Education Level</option>
                  <option>Matric</option>
                  <option>ICS</option>
                  <option>FSc Pre-Engineering</option>
                  <option>FSc Pre-Medical</option>
                  <option>ICom</option>
                  <option>BS</option>
                </select>
                <select
                  value={profile.interest}
                  onChange={(e) => setProfile({ ...profile, interest: e.target.value })}
                  className="w-full rounded-lg border border-navy-800/15 px-3 py-2 text-sm"
                >
                  <option value="">Interest</option>
                  <option>Computer Science</option>
                  <option>Medical</option>
                  <option>Engineering</option>
                  <option>Business</option>
                </select>
                <input
                  value={profile.city}
                  onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  placeholder="City"
                  className="w-full rounded-lg border border-navy-800/15 px-3 py-2 text-sm"
                />
                <button
                  disabled={saving}
                  className="w-full rounded-lg bg-navy-900 py-2 text-sm font-medium text-cream hover:bg-navy-800 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Profile"}
                </button>
              </form>
            </div>

            {/* Recent Searches */}
            <div className="rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated">
              <div className="mb-3 flex items-center gap-2 text-navy-900">
                <Clock size={16} /> <h3 className="font-display font-semibold">Recent Searches</h3>
              </div>
              {history.length === 0 ? (
                <p className="text-sm text-navy-800/50">Abhi tak koi sawal nahi poocha gaya.</p>
              ) : (
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {history.slice(0, 8).map((h) => (
                    <li key={h.question_id} className="rounded-lg bg-navy-50 px-3 py-2 text-xs text-navy-800/70">
                      {h.question_text}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Universities */}
            <div className="rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated">
              <div className="mb-3 flex items-center gap-2 text-navy-900">
                <Landmark size={16} /> <h3 className="font-display font-semibold">Recommended Universities</h3>
              </div>
              <ul className="space-y-2 text-xs text-navy-800/70">
                {universities.slice(0, 4).map((u) => (
                  <li key={u.university_id} className="flex justify-between rounded-lg bg-navy-50 px-3 py-2">
                    <span>{u.name}</span>
                    <span className="text-gold-600">{u.merit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Scholarships */}
            <div className="rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated">
              <div className="mb-3 flex items-center gap-2 text-navy-900">
                <Wallet size={16} /> <h3 className="font-display font-semibold">Scholarships</h3>
              </div>
              <ul className="space-y-2 text-xs text-navy-800/70">
                {scholarships.slice(0, 4).map((s) => (
                  <li key={s.scholarship_id} className="rounded-lg bg-navy-50 px-3 py-2">
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

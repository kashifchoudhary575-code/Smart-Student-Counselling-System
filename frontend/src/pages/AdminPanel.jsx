import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, Landmark, Wallet, BrainCircuit, LogOut, Trash2, Plus, GraduationCap,
} from "lucide-react";
import adminApi from "../utils/adminApi";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "students", label: "Students", icon: Users },
  { id: "universities", label: "Universities", icon: Landmark },
  { id: "scholarships", label: "Scholarships", icon: Wallet },
  { id: "knowledge", label: "AI Knowledge Base", icon: BrainCircuit },
];

export default function AdminPanel() {
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  const [kb, setKb] = useState([]);
  const navigate = useNavigate();

  const [uniForm, setUniForm] = useState({ name: "", city: "", merit: "", website: "" });
  const [schForm, setSchForm] = useState({ name: "", eligibility: "", provider: "" });
  const [kbForm, setKbForm] = useState({ topic: "", keywords: "", guidance: "" });

  const loadAll = () => {
    adminApi.get("/admin/analytics").then((r) => setStats(r.data)).catch(handle401);
    adminApi.get("/admin/students").then((r) => setStudents(r.data.students)).catch(() => {});
    adminApi.get("/universities").then((r) => setUniversities(r.data.universities)).catch(() => {});
    adminApi.get("/scholarships").then((r) => setScholarships(r.data.scholarships)).catch(() => {});
    adminApi.get("/admin/knowledge-base").then((r) => setKb(r.data.knowledgeBase)).catch(() => {});
  };

  const handle401 = (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("ssc_admin_token");
      navigate("/admin/login");
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("ssc_admin_token")) {
      navigate("/admin/login");
      return;
    }
    loadAll();
    // eslint-disable-next-line
  }, []);

  const logout = () => {
    localStorage.removeItem("ssc_admin_token");
    navigate("/admin/login");
  };

  const addUniversity = async (e) => {
    e.preventDefault();
    await adminApi.post("/admin/universities", { ...uniForm, programs: [] });
    setUniForm({ name: "", city: "", merit: "", website: "" });
    loadAll();
  };
  const deleteUniversity = async (id) => {
    await adminApi.delete(`/admin/universities/${id}`);
    loadAll();
  };

  const addScholarship = async (e) => {
    e.preventDefault();
    await adminApi.post("/admin/scholarships", schForm);
    setSchForm({ name: "", eligibility: "", provider: "" });
    loadAll();
  };
  const deleteScholarship = async (id) => {
    await adminApi.delete(`/admin/scholarships/${id}`);
    loadAll();
  };

  const addKb = async (e) => {
    e.preventDefault();
    await adminApi.post("/admin/knowledge-base", {
      ...kbForm,
      keywords: kbForm.keywords.split(",").map((k) => k.trim()).filter(Boolean),
    });
    setKbForm({ topic: "", keywords: "", guidance: "" });
    loadAll();
  };
  const deleteKb = async (id) => {
    await adminApi.delete(`/admin/knowledge-base/${id}`);
    loadAll();
  };

  const deleteStudent = async (id) => {
    await adminApi.delete(`/admin/students/${id}`);
    loadAll();
  };

  return (
    <div className="flex min-h-screen bg-navy-50/40">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-navy-800/10 bg-navy-900 p-5 text-cream md:flex">
        <div className="mb-8 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/15 text-gold-400">
            <GraduationCap size={18} />
          </span>
          <span className="font-display font-semibold">Rahnuma Admin</span>
        </div>
        <nav className="flex-1 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                tab === id ? "bg-gold-500 text-navy-900 font-medium" : "text-cream/70 hover:bg-navy-800"
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-2 text-sm text-cream/50 hover:text-cream">
          <LogOut size={16} /> Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10">
        <h1 className="font-display text-2xl font-semibold text-navy-900">
          {TABS.find((t) => t.id === tab)?.label}
        </h1>

        {tab === "overview" && stats && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Students", value: stats.studentCount },
              { label: "Questions Asked", value: stats.questionCount },
              { label: "Universities", value: stats.universityCount },
              { label: "Scholarships", value: stats.scholarshipCount },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated">
                <p className="text-sm text-navy-800/50">{s.label}</p>
                <p className="mt-2 font-display text-3xl font-semibold text-navy-900">{s.value}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "students" && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-navy-800/10 bg-white card-elevated">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-50 text-navy-800/60">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Gmail</th>
                  <th className="px-4 py-3">Interest</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.student_id} className="border-t border-navy-800/5">
                    <td className="px-4 py-3">{s.name}</td>
                    <td className="px-4 py-3">{s.gmail}</td>
                    <td className="px-4 py-3">{s.interest || "-"}</td>
                    <td className="px-4 py-3">{s.city || "-"}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => deleteStudent(s.student_id)} className="text-red-500 hover:text-red-700">
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "universities" && (
          <div className="mt-6 space-y-6">
            <form onSubmit={addUniversity} className="grid gap-3 rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated sm:grid-cols-4">
              <input required placeholder="Name" value={uniForm.name} onChange={(e) => setUniForm({ ...uniForm, name: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <input placeholder="City" value={uniForm.city} onChange={(e) => setUniForm({ ...uniForm, city: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <input placeholder="Merit e.g. 75%" value={uniForm.merit} onChange={(e) => setUniForm({ ...uniForm, merit: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <button className="flex items-center justify-center gap-1 rounded-lg bg-navy-900 text-cream text-sm py-2 hover:bg-navy-800"><Plus size={14}/> Add</button>
            </form>
            <div className="overflow-hidden rounded-2xl border border-navy-800/10 bg-white card-elevated">
              <table className="w-full text-left text-sm">
                <thead className="bg-navy-50 text-navy-800/60"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">City</th><th className="px-4 py-3">Merit</th><th className="px-4 py-3"></th></tr></thead>
                <tbody>
                  {universities.map((u) => (
                    <tr key={u.university_id} className="border-t border-navy-800/5">
                      <td className="px-4 py-3">{u.name}</td>
                      <td className="px-4 py-3">{u.city}</td>
                      <td className="px-4 py-3">{u.merit}</td>
                      <td className="px-4 py-3"><button onClick={() => deleteUniversity(u.university_id)} className="text-red-500 hover:text-red-700"><Trash2 size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "scholarships" && (
          <div className="mt-6 space-y-6">
            <form onSubmit={addScholarship} className="grid gap-3 rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated sm:grid-cols-4">
              <input required placeholder="Name" value={schForm.name} onChange={(e) => setSchForm({ ...schForm, name: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <input placeholder="Provider" value={schForm.provider} onChange={(e) => setSchForm({ ...schForm, provider: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <input placeholder="Eligibility" value={schForm.eligibility} onChange={(e) => setSchForm({ ...schForm, eligibility: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <button className="flex items-center justify-center gap-1 rounded-lg bg-navy-900 text-cream text-sm py-2 hover:bg-navy-800"><Plus size={14}/> Add</button>
            </form>
            <div className="overflow-hidden rounded-2xl border border-navy-800/10 bg-white card-elevated">
              <table className="w-full text-left text-sm">
                <thead className="bg-navy-50 text-navy-800/60"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Provider</th><th className="px-4 py-3">Eligibility</th><th className="px-4 py-3"></th></tr></thead>
                <tbody>
                  {scholarships.map((s) => (
                    <tr key={s.scholarship_id} className="border-t border-navy-800/5">
                      <td className="px-4 py-3">{s.name}</td>
                      <td className="px-4 py-3">{s.provider}</td>
                      <td className="px-4 py-3">{s.eligibility}</td>
                      <td className="px-4 py-3"><button onClick={() => deleteScholarship(s.scholarship_id)} className="text-red-500 hover:text-red-700"><Trash2 size={15} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "knowledge" && (
          <div className="mt-6 space-y-6">
            <form onSubmit={addKb} className="grid gap-3 rounded-2xl border border-navy-800/10 bg-white p-5 card-elevated sm:grid-cols-2">
              <input required placeholder="Topic" value={kbForm.topic} onChange={(e) => setKbForm({ ...kbForm, topic: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <input placeholder="Keywords (comma separated)" value={kbForm.keywords} onChange={(e) => setKbForm({ ...kbForm, keywords: e.target.value })} className="rounded-lg border border-navy-800/15 px-3 py-2 text-sm" />
              <textarea required placeholder="Guidance / Answer text" value={kbForm.guidance} onChange={(e) => setKbForm({ ...kbForm, guidance: e.target.value })} className="sm:col-span-2 rounded-lg border border-navy-800/15 px-3 py-2 text-sm" rows={3} />
              <button className="sm:col-span-2 flex items-center justify-center gap-1 rounded-lg bg-navy-900 text-cream text-sm py-2 hover:bg-navy-800"><Plus size={14}/> Add Knowledge</button>
            </form>
            <div className="space-y-3">
              {kb.map((k) => (
                <div key={k.kb_id} className="flex items-start justify-between rounded-2xl border border-navy-800/10 bg-white p-4 card-elevated">
                  <div>
                    <p className="font-medium text-navy-900">{k.topic}</p>
                    <p className="mt-1 text-xs text-navy-800/50">{k.guidance}</p>
                  </div>
                  <button onClick={() => deleteKb(k.kb_id)} className="text-red-500 hover:text-red-700"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

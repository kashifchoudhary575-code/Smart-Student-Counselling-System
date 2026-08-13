import { Compass, Bot, Landmark, Wallet, History, ShieldCheck } from "lucide-react";

const FEATURES = [
  { icon: Compass, title: "Career Guidance", desc: "Matric ke baad kis field mein jana hai — interest ke mutabiq clear roadmap." },
  { icon: Bot, title: "24/7 AI Chatbot", desc: "Fast, to-the-point jawab, exactly jaisa Gemini deta hai — din ho ya raat." },
  { icon: Landmark, title: "University Suggestions", desc: "Merit, city aur programs ke hisaab se best-fit universities compare karein." },
  { icon: Wallet, title: "Scholarship Finder", desc: "HEC, Ehsaas, PEEF jaisi scholarships ki eligibility aur deadlines ek jagah." },
  { icon: History, title: "Search History", desc: "Apne purane sawal aur jawab dashboard se kabhi bhi dobara dekhein." },
  { icon: ShieldCheck, title: "Secure Google Login", desc: "Ek click mein Gmail se secure login, koi password yaad rakhne ki zaroorat nahi." },
];

export default function Features() {
  return (
    <section id="features" className="bg-navy-900 py-20 text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">Kya Milega</span>
          <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
            Ek platform, har confusion ka hal
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="rounded-2xl border border-cream/10 bg-navy-800/60 p-6 transition hover:border-gold-500/40 hover:bg-navy-800"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-cream/60">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

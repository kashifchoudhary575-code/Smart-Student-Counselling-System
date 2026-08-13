import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "Website use karne ke liye kya paisay dene hongay?", a: "Nahi, Rahnuma bilkul free hai. Sirf Gmail se login karein aur guidance lena shuru karein." },
  { q: "Chatbot kitni tezi se jawab deta hai?", a: "AI chatbot chand seconds mein easy aur to-the-point jawab deta hai — bilkul Gemini jaisa." },
  { q: "Kya mera data safe hai?", a: "Ji haan, hum Google OAuth secure login use karte hain aur aapka data encrypted database mein store hota hai." },
  { q: "Kya main apni history dobara dekh sakta hoon?", a: "Bilkul — dashboard ke 'Recent Searches' section mein aapke tamam purane sawal-jawab save rehte hain." },
];

export default function Faqs() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faqs" className="mx-auto max-w-4xl px-6 py-20">
      <div className="mb-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">FAQs</span>
        <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900">Sawalat? Hum sun rahe hain.</h2>
      </div>

      <div className="divide-y divide-navy-800/10 rounded-2xl border border-navy-800/10 bg-white/60">
        {FAQS.map((item, i) => (
          <div key={i} className="p-5">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="font-medium text-navy-900">{item.q}</span>
              <ChevronDown
                size={18}
                className={`text-gold-600 transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            {open === i && <p className="mt-3 text-sm text-navy-800/70">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

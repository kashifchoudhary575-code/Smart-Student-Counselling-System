import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";
import api from "../utils/api";
import ChatMarkdown from "./ChatMarkdown";

const STARTER_PROMPTS = [
  "Matric ke baad kya karun?",
  "ICS ya FSc?",
  "Scholarship kaise milegi?",
  "BS Computer Science kis university se karun?",
];

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Assalam-o-Alaikum! Main aapka AI counsellor hoon. Apna sawal poochein — matric, career, university ya scholarship, kuch bhi." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text) => {
    const question = (text ?? input).trim();
    if (!question || loading) return;

    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await api.post("/chat", { question });
      setMessages((m) => [...m, { role: "bot", text: data.answer }]);
    } catch (err) {
      const msg =
        err.response?.status === 401
          ? "Session expired hai — dobara Google se login karein."
          : "Kuch masla ho gaya, please dobara try karein.";
      setMessages((m) => [...m, { role: "bot", text: msg }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[560px] flex-col rounded-2xl border border-navy-800/10 bg-white card-elevated">
      <div className="flex items-center gap-2 rounded-t-2xl bg-navy-900 px-5 py-4 text-cream">
        <Sparkles size={18} className="text-gold-400" />
        <div>
          <p className="font-display font-semibold">AI Counsellor</p>
          <p className="text-xs text-cream/50">Fast • Easy Language • 24/7</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user"
                  ? "rounded-br-sm bg-navy-900 text-cream"
                  : "rounded-bl-sm bg-navy-50 text-navy-900"
              }`}
            >
              {m.role === "bot" ? <ChatMarkdown text={m.text} /> : m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-navy-50 px-4 py-2.5 text-sm text-navy-700">
              <Loader2 size={14} className="animate-spin" /> Type ho raha hai...
            </div>
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 border-t border-navy-800/10 px-5 py-3">
          {STARTER_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              className="rounded-full border border-navy-800/15 px-3 py-1.5 text-xs text-navy-800/70 hover:border-gold-500 hover:text-navy-900"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex items-center gap-2 border-t border-navy-800/10 p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Apna sawal likhein..."
          className="flex-1 rounded-full border border-navy-800/15 bg-navy-50/50 px-4 py-2.5 text-sm outline-none focus:border-gold-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-gold-400 transition hover:bg-navy-800 disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}

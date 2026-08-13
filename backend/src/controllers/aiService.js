const axios = require("axios");
const { KnowledgeBase } = require("../models");

/**
 * Tries to answer instantly from the admin-managed knowledge base (fast, free, offline).
 * Falls back to the Gemini API for anything not covered locally.
 */
async function getChatbotAnswer(questionText) {
  const lower = questionText.toLowerCase();

  // 1. Fast path: rule-based knowledge base lookup
  const entries = await KnowledgeBase.findAll();
  for (const entry of entries) {
    const hit = entry.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    if (hit) {
      return { text: entry.guidance, source: "knowledge-base" };
    }
  }

  // 2. AI fallback: Gemini API
  if (process.env.GEMINI_API_KEY) {
    try {
      const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
      const systemPrompt =
        "Tum Pakistan ke students ke liye ek friendly AI career counsellor ho. Roman Urdu ya Urdu-English mix mein, chhota, easy aur to-the-point jawab do (max 4-5 lines). Sirf education, career, university, admission aur scholarship guidance do jo Pakistan ke context se related ho. Formatting: agar list dena ho to har point ko naye line par '* ' se shuru karo (ek hi line mein sab points mat likho), aur zaroori labels ke liye **bold** use kar sakte ho.";

      const { data } = await axios.post(url, {
        contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nStudent ka sawal: ${questionText}` }] }],
      });

      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return { text, source: "gemini" };
    } catch (err) {
      console.error("Gemini API error:", err.response?.data || err.message);
    }
  }

  // 3. Safe generic fallback if nothing else worked
  return {
    text:
      "Is sawal ka detailed jawab abhi available nahi hai. Please apne subject/interest (Computer, Medical, Business) mention karein taake behtar guidance mil sake, ya humare counsellor se contact karein.",
    source: "fallback",
  };
}

module.exports = { getChatbotAnswer };

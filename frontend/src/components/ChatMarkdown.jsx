// Very small markdown renderer for chatbot replies — just enough to turn
// **bold** into <strong> and "* item" bullet lines into a real list, so the
// stars from the AI's markdown-style output never show up as literal text.

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ChatMarkdown({ text }) {
  // Gemini often returns bullets separated by spaces rather than real line
  // breaks, e.g. "* **A:** ... * **B:** ...". Insert a newline before every
  // "* " bullet marker (but not inside "**bold**") so both styles work.
  const normalized = text.replace(/\s\*\s(?=\*\*|[A-Za-z])/g, "\n* ").replace(/^\*\s/, "* ");

  const lines = normalized.split(/\n+/).filter(Boolean);
  const looksLikeBullets = lines.filter((l) => /^\s*[-*]\s+/.test(l)).length >= 2;

  if (!looksLikeBullets) {
    return <p className="whitespace-pre-wrap">{renderInline(text)}</p>;
  }

  const intro = [];
  const bullets = [];
  lines.forEach((line) => {
    const match = line.match(/^\s*[-*]\s+(.*)/);
    if (match) bullets.push(match[1]);
    else intro.push(line);
  });

  return (
    <div className="space-y-1.5">
      {intro.length > 0 && <p className="whitespace-pre-wrap">{renderInline(intro.join(" "))}</p>}
      <ul className="list-disc space-y-1 pl-4">
        {bullets.map((b, i) => (
          <li key={i}>{renderInline(b)}</li>
        ))}
      </ul>
    </div>
  );
}

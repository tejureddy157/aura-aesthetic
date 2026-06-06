import { useState } from "react";
import { MessageCircle, Sparkles, X, Send } from "lucide-react";

const suggestions = [
  "I have acne concerns",
  "Hair fall treatment",
  "Anti-aging options",
  "Book an appointment",
];

const replies: Record<string, string> = {
  "acne": "Our dermatologists recommend a 3-step Acne Clear Protocol — chemical peel, LED therapy and home care. Want to book a free consult?",
  "hair": "PRP Therapy and our Hair Regrowth Program show great results. Shall I check available slots this week?",
  "anti-aging": "Botox, fillers and our Skin Tightening sessions are popular. Would you like a personalized plan?",
  "book": "Lovely! Please share your name, phone and preferred date — or use the booking form below.",
  "default": "Thanks for your message! A specialist will reply shortly. You can also book instantly via WhatsApp.",
};

function botReply(text: string) {
  const t = text.toLowerCase();
  if (t.includes("acne") || t.includes("pimple")) return replies.acne;
  if (t.includes("hair")) return replies.hair;
  if (t.includes("anti") || t.includes("aging") || t.includes("botox") || t.includes("filler")) return replies["anti-aging"];
  if (t.includes("book") || t.includes("appoint")) return replies.book;
  return replies.default;
}

export function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hi, I'm Lumi ✨ your AI beauty assistant. How can I help today?" },
  ]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMessages((m) => [...m, { role: "bot", text: botReply(text) }]), 500);
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 items-end">
        {chatOpen && (
          <div className="w-[92vw] max-w-sm bg-card rounded-3xl shadow-glow border border-border overflow-hidden flex flex-col" style={{ height: "min(70vh, 520px)" }}>
            <div className="bg-gradient-gold text-primary-foreground p-4 flex items-center gap-3">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-white/20">
                <Sparkles className="w-4 h-4" />
              </span>
              <div className="flex-1">
                <p className="font-display text-lg leading-none">Lumi Assistant</p>
                <p className="text-xs opacity-80">Online · replies instantly</p>
              </div>
              <button onClick={() => setChatOpen(false)} aria-label="Close" className="p-1.5 rounded-lg hover:bg-white/15">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-luxe">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] text-sm rounded-2xl px-4 py-2.5 ${m.role === "user" ? "bg-ink text-white rounded-br-sm" : "bg-card text-foreground rounded-bl-sm shadow-card"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} className="text-xs bg-card/80 backdrop-blur px-3 py-1.5 rounded-full border border-border hover:bg-card">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-3 border-t border-border bg-card flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
                className="flex-1 bg-secondary rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button type="submit" aria-label="Send" className="grid place-items-center w-10 h-10 rounded-full bg-gradient-gold text-primary-foreground shrink-0 shadow-soft">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setChatOpen((v) => !v)}
          className="grid place-items-center w-14 h-14 rounded-full bg-gradient-gold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
          aria-label="Open AI assistant"
        >
          <Sparkles className="w-5 h-5" />
        </button>

        <a
          href="https://wa.me/15555555555?text=Hi%2C%20I%20would%20like%20to%20book%20a%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-glow hover:scale-105 transition-transform relative"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/40" />
        </a>
      </div>
    </>
  );
}

"use client";

import { useState, useRef, useEffect, FormEvent } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "👋 Willkommen bei Bella Apartments! Ich bin Ihr persönlicher digitaler Support-Assistent. Ich beantworte gerne Fragen zu unseren Studios, Geräten, Parkplätzen oder gebe Ihnen lokale Empfehlungen für Kaštel Štafilić. Wie kann ich Ihnen heute helfen?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    await sendMessage(input.trim());
  }

  async function sendMessage(text: string) {
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3002/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, session }),
      });
      const data = await res.json();
      setSession(data.session || {});
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.escalated
            ? `${data.reply}\n\n📞 *Ein Mitarbeiter wurde benachrichtigt und wird sich in Kürze melden.*`
            : data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Entschuldigung, ich bin momentan nicht verfügbar. Bitte senden Sie eine E-Mail an support@bella-apartments.de oder nutzen Sie unser Kontaktformular.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // Quick prompt chips
  const quickChips = [
    { label: "🍳 Wie bediene ich den Herd?", prompt: "Wie bediene ich den Herd / das Kochfeld?" },
    { label: "🚗 Wo ist mein Parkplatz?", prompt: "Wo kann ich parken und wie funktioniert die Schranke?" },
    { label: "🍽️ Beste Restaurants in der Nähe?", prompt: "Welche Restaurants und Konobas in Kaštel Štafilić empfehlt ihr?" },
  ];

  return (
    <>
      {/* Floating Chat Bubble with Luxury Overlays */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#0E171B] text-white shadow-xl hover:bg-[#C5A880] hover:text-[#0E171B] transition-all duration-300 ease-out hover:scale-[1.05] active:scale-[0.95]"
        aria-label="Chat mit uns"
      >
        {open ? (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        )}
      </button>

      {/* Branded Chat Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl border border-[rgba(142,137,126,0.18)] bg-white shadow-2xl overflow-hidden animate-fadeIn flex flex-col max-h-[550px]">
          
          {/* Header in Riviera Obsidian with Adriatic Champagne Subtitle */}
          <div className="bg-[#0E171B] px-5 py-4 text-white flex items-center gap-3">
            <div className="relative">
              <span className="h-2 w-2 rounded-full bg-[#5F7568] absolute bottom-0 right-0 border border-[#0E171B] animate-pulse" />
              <div className="h-9 w-9 rounded-full bg-[#C5A880]/10 flex items-center justify-center border border-[#C5A880]/30 font-serif text-sm italic text-[#C5A880]">
                B
              </div>
            </div>
            <div>
              <p className="font-serif font-normal tracking-wide text-sm">Bella AI Assistent</p>
              <p className="text-[10px] text-stone-400 font-sans tracking-wide uppercase font-semibold">Online &amp; bereit</p>
            </div>
          </div>

          {/* Messages Panel - Kaštel Alabaster background */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-[#FAF9F5] max-h-[350px]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#0E171B] text-white rounded-br-sm shadow-sm"
                      : "bg-white border border-[rgba(142,137,126,0.12)] text-stone-800 rounded-bl-sm shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm bg-white border border-[rgba(142,137,126,0.12)] px-4 py-2 text-xs text-stone-400 flex items-center gap-1.5 shadow-sm">
                  <span className="h-1 w-1 bg-stone-400 rounded-full animate-bounce" />
                  <span className="h-1 w-1 bg-stone-400 rounded-full animate-bounce delay-100" />
                  <span className="h-1 w-1 bg-stone-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Chips Wrapper */}
          {messages.length === 1 && (
            <div className="bg-[#FAF9F5] px-5 pb-3 pt-1 flex flex-col gap-1.5">
              <span className="text-[9px] uppercase tracking-wider font-semibold text-stone-400 mb-0.5">Quick Actions</span>
              <div className="flex flex-col gap-1.5">
                {quickChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(chip.prompt)}
                    className="text-left text-[11px] text-stone-600 bg-white hover:bg-stone-50 border border-[rgba(142,137,126,0.12)] rounded-lg px-3 py-2 transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.01)] hover:scale-[1.01]"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Panel with Gold Focus underline */}
          <form onSubmit={handleSubmit} className="border-t border-[rgba(142,137,126,0.12)] p-4 flex gap-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Frage stellen..."
              disabled={loading}
              className="flex-1 rounded-full border border-stone-200 px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#C5A880] focus:border-[#C5A880] disabled:opacity-50 text-stone-800 placeholder-stone-400 bg-stone-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#0E171B] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#C5A880] hover:text-[#0E171B] disabled:opacity-50 transition-all duration-300"
            >
              Senden
            </button>
          </form>
        </div>
      )}
    </>
  );
}

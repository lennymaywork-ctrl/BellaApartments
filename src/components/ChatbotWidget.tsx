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
        "👋 Willkommen bei Bella Apartments! Ich helfe Ihnen gerne bei Fragen zu unseren Studios, der Ausstattung, der Umgebung oder der Buchung weiter. Wie kann ich Ihnen helfen?",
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

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3002/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, session }),
      });
      const data = await res.json();
      setSession(data.session || {});
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.escalated
            ? `${data.reply}\n\n📞 *Ein menschlicher Mitarbeiter wurde benachrichtigt.*`
            : data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Entschuldigung, ich bin momentan nicht verfügbar. Bitte senden Sie eine E-Mail an support@bella-apartments.de.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#0E171B] text-white shadow-lg hover:bg-[#1a2a30] transition-all duration-300"
        aria-label="Chat mit uns"
      >
        {open ? (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white shadow-2xl overflow-hidden"
          style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
          <div className="bg-[#0E171B] px-4 py-3 text-white">
            <p className="font-medium">Bella Apartments Assistent</p>
            <p className="text-xs text-[#8E897E]">Fragen zu unseren Studios &amp; der Umgebung</p>
          </div>

          <div className="h-80 overflow-y-auto px-4 py-3 space-y-3 bg-[#FAF9F5]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#0E171B] text-white rounded-br-sm"
                      : "bg-white border border-[rgba(142,137,126,0.12)] text-[#8E897E] rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm bg-white border border-[rgba(142,137,126,0.12)] px-4 py-2 text-sm text-[#8E897E]">
                  schreibt...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="border-t border-[rgba(142,137,126,0.12)] p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Eine Frage stellen..."
              disabled={loading}
              className="flex-1 rounded-full border border-[rgba(142,137,126,0.2)] px-4 py-2 text-sm text-[#0E171B] placeholder:text-[#8E897E]/50 focus:outline-none focus:border-[#C5A880] transition-colors disabled:opacity-50 bg-transparent"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#0E171B] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a2a30] disabled:opacity-50 transition-all duration-300"
            >
              Senden
            </button>
          </form>
        </div>
      )}
    </>
  );
}
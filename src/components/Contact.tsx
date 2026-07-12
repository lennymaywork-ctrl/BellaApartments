"use client";

import { useState, FormEvent } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate send — in production, connect to an API route
    setTimeout(() => setStatus("sent"), 1000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF9F5]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B]">
            Kontaktieren Sie uns
          </h2>
          <p className="mt-4 text-lg text-[#8E897E] font-light">
            Haben Sie Fragen zu unseren Studios, wünschen ein individuelles Angebot oder möchten Sie
            eine Reservierung anfragen? Schreiben Sie uns — wir antworten in der Regel innerhalb weniger Stunden.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-xl space-y-6">
          {status === "sent" ? (
            <div className="rounded-2xl bg-white border border-[rgba(142,137,126,0.12)] p-8 text-center">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-serif text-xl font-light text-[#0E171B]">Nachricht gesendet!</h3>
              <p className="mt-2 text-[#8E897E] font-light">
                Vielen Dank für Ihre Anfrage. Wir melden uns umgehend bei Ihnen.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full bg-[#0E171B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a2a30] transition-all duration-300"
              >
                Neue Nachricht
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#0E171B] mb-2">
                    Name <span className="text-[#C5A880]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="z.B. Max Mustermann"
                    className="w-full bg-transparent border-b border-[rgba(142,137,126,0.2)] py-3 text-[#0E171B] placeholder:text-[#8E897E]/50 focus:border-[#C5A880] focus:outline-none transition-colors duration-300 font-light"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#0E171B] mb-2">
                    E-Mail <span className="text-[#C5A880]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="max@beispiel.de"
                    className="w-full bg-transparent border-b border-[rgba(142,137,126,0.2)] py-3 text-[#0E171B] placeholder:text-[#8E897E]/50 focus:border-[#C5A880] focus:outline-none transition-colors duration-300 font-light"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#0E171B] mb-2">
                  Nachricht <span className="text-[#C5A880]">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Erzählen Sie uns von Ihrer Reise oder Anfrage..."
                  className="w-full bg-transparent border-b border-[rgba(142,137,126,0.2)] py-3 text-[#0E171B] placeholder:text-[#8E897E]/50 focus:border-[#C5A880] focus:outline-none transition-colors duration-300 font-light resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-[#0E171B] px-8 py-3.5 text-base font-medium text-white hover:bg-[#1a2a30] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Wird gesendet …" : "Nachricht senden"}
              </button>
              <p className="text-xs text-center text-[#8E897E]/60 font-light">
                Wir antworten in der Regel innerhalb weniger Stunden während unserer Geschäftszeiten.
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
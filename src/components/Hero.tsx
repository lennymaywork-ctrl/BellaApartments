export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-[#0E171B] overflow-hidden">
      {/* Hero image - full background with dark overlay */}
      <div className="absolute inset-0">
        <img
          src="/environment-pano.jpeg"
          alt="Blick auf die Adria und die Küste bei Kaštel Štafilić"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% center" }}
        />
        {/* DARK OVERLAY — direkt über dem Bild, bevor Text kommt */}
        <div className="absolute inset-0 bg-black/50 lg:bg-black/40" />
        {/* Additional gradient overlay for extra depth on text side */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      </div>

      {/* Decorative background pattern */}
      <div className="absolute inset-0 lg:right-1/2">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 50%, rgba(197, 168, 128, 0.12) 0%, transparent 50%), radial-gradient(circle at 85% 30%, rgba(95, 117, 104, 0.08) 0%, transparent 40%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40 w-full">
        <div className="max-w-2xl lg:max-w-xl">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-[#C5A880] border border-white/20 backdrop-blur-md"
            style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.6)" }}
          >
            <span className="h-2 w-2 rounded-full bg-[#C5A880] animate-pulse" />
            2 exklusive Studios an der Adriaküste
          </div>

          <h1
            className="font-serif text-5xl sm:text-6xl md:text-7xl font-light leading-tight tracking-tight text-white"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 4px 20px rgba(0,0,0,0.4)" }}
          >
            Ihr Zuhause an der{" "}
            <span className="italic text-[#C5A880]">Adria</span>
          </h1>

          <p
            className="mt-6 text-lg sm:text-xl leading-relaxed text-white/90 max-w-xl font-light"
            style={{ textShadow: "0 1px 6px rgba(0,0,0,0.7)" }}
          >
            Entdecken Sie stilvoll eingerichtete Studio-Apartments in{" "}
            <strong className="text-white font-medium">Kaštel Štafilić</strong>, nur wenige
            Minuten von Trogir und Split entfernt. Moderner Komfort trifft auf dalmatinischen Charme.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#properties"
              className="rounded-full bg-[#C5A880] px-8 py-3.5 text-base font-medium text-[#0E171B] hover:bg-[#d4b994] transition-all duration-300 shadow-lg"
            >
              Unterkünfte ansehen
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/30 px-8 py-3.5 text-base font-medium text-white hover:bg-white/10 transition-all duration-300"
            >
              Mehr erfahren
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/20 pt-8 max-w-md">
            <div>
              <p className="text-2xl font-serif text-[#C5A880]" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>4.8★</p>
              <p className="text-sm text-white/70 font-light">Durchschnittliche Bewertung</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-[#C5A880]" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>85%+</p>
              <p className="text-sm text-white/70 font-light">Auslastung</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-[#C5A880]" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>24/7</p>
              <p className="text-sm text-white/70 font-light">Support</p>
            </div>
          </div>
        </div>

        {/* Decorative large serif letter */}
        <div className="absolute right-0 bottom-0 opacity-[0.04] pointer-events-none select-none">
          <span className="font-serif text-[40rem] leading-none text-white">B</span>
        </div>
      </div>
    </section>
  );
}
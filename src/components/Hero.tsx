export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-[#FAF9F5] overflow-hidden">
      {/* Hero image - right side - with darker overlay for readability */}
      <div className="absolute inset-0 lg:inset-auto lg:right-0 lg:w-1/2 lg:h-full">
        <img
          src="/environment-pano.jpeg"
          alt="Blick auf die Adria und die Küste bei Kaštel Štafilić"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F5] via-[#FAF9F5]/70 to-[#FAF9F5]/40 lg:from-[#FAF9F5] lg:via-[#FAF9F5]/50 lg:to-[#FAF9F5]/20" />
      </div>

      {/* Decorative background pattern (left side only) */}
      <div className="absolute inset-0 lg:right-1/2">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 50%, rgba(197, 168, 128, 0.08) 0%, transparent 50%), radial-gradient(circle at 85% 30%, rgba(95, 117, 104, 0.06) 0%, transparent 40%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40 w-full">
        <div className="max-w-2xl lg:max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#0E171B]/5 px-4 py-1.5 text-sm text-[#5F7568] border border-[rgba(142,137,126,0.12)] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#C5A880] animate-pulse" />
            2 exklusive Studios an der Adriaküste
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light leading-tight tracking-tight text-[#0E171B] drop-shadow-sm">
            Ihr Zuhause an der{" "}
            <span className="italic text-[#C5A880] drop-shadow-md">Adria</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#8E897E] max-w-xl font-light drop-shadow-sm">
            Entdecken Sie stilvoll eingerichtete Studio-Apartments in{" "}
            <strong className="text-[#0E171B] font-medium">Kaštel Štafilić</strong>, nur wenige
            Minuten von Trogir und Split entfernt. Moderner Komfort trifft auf dalmatinischen Charme.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#properties"
              className="rounded-full bg-[#0E171B] px-8 py-3.5 text-base font-medium text-white hover:bg-[#1a2a30] transition-all duration-300"
            >
              Unterkünfte ansehen
            </a>
            <a
              href="#about"
              className="rounded-full border border-[rgba(142,137,126,0.3)] px-8 py-3.5 text-base font-medium text-[#8E897E] hover:border-[#0E171B] hover:text-[#0E171B] transition-all duration-300"
            >
              Mehr erfahren
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-[rgba(142,137,126,0.12)] pt-8 max-w-md">
            <div>
              <p className="text-2xl font-serif text-[#0E171B]">4.8★</p>
              <p className="text-sm text-[#8E897E] font-light">Durchschnittliche Bewertung</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-[#0E171B]">85%+</p>
              <p className="text-sm text-[#8E897E] font-light">Auslastung</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-[#0E171B]">24/7</p>
              <p className="text-sm text-[#8E897E] font-light">Support</p>
            </div>
          </div>
        </div>

        {/* Decorative large serif letter */}
        <div className="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none select-none">
          <span className="font-serif text-[40rem] leading-none text-[#0E171B]">B</span>
        </div>
      </div>
    </section>
  );
}
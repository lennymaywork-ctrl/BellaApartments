export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-teal-950 via-teal-900 to-stone-900 overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(234, 179, 8, 0.2) 0%, transparent 40%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40 w-full">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-800/50 px-4 py-1.5 text-sm text-teal-200 border border-teal-700/40">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            2 exklusive Studios an der Adriaküste
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-white">
            Ihr Zuhause an der{" "}
            <span className="text-amber-400">Adria</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-stone-300 max-w-xl">
            Entdecken Sie stilvoll eingerichtete Studio-Apartments in{" "}
            <strong className="text-white">Kaštel Štafilić</strong>, nur wenige
            Minuten von Trogir und Split entfernt. Moderner Komfort trifft auf dalmatinischen Charme.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#properties"
              className="rounded-full bg-amber-400 px-8 py-3.5 text-base font-semibold text-stone-900 hover:bg-amber-300 transition-colors"
            >
              Unterkünfte ansehen
            </a>
            <a
              href="#about"
              className="rounded-full border border-stone-400 px-8 py-3.5 text-base font-semibold text-stone-200 hover:bg-white/10 transition-colors"
            >
              Mehr erfahren
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-teal-800/60 pt-8 max-w-md">
            <div>
              <p className="text-2xl font-bold text-white">4.8★</p>
              <p className="text-sm text-stone-400">Durchschnittliche Bewertung</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">85%+</p>
              <p className="text-sm text-stone-400">Auslastung</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">24/7</p>
              <p className="text-sm text-stone-400">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
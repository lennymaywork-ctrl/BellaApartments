export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B]">
            Über Bella Apartments
          </h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-[#8E897E] font-light">
            <p>
              Bella Apartments ist eine moderne Plattform für Premium-Ferienwohnungen
              entlang der atemberaubenden dalmatinischen Küste. Unsere Unterkünfte befinden
              sich in{" "}
              <strong className="text-[#0E171B] font-medium">Kaštel Štafilić</strong>,
              einer charmanten Küstenstadt, die perfekt zwischen der historischen Stadt{" "}
              <strong className="text-[#0E171B] font-medium">Trogir</strong> (UNESCO-Weltkulturerbe)
              und <strong className="text-[#0E171B] font-medium">Split</strong>, Kroatiens pulsierender
              zweitgrößter Stadt, gelegen ist.
            </p>
            <p>
              Ob Sie als Urlauber sonnenverwöhnte Tage an der Adria verbringen oder
              als Geschäftsreisender einen zuverlässigen Rückzugsort benötigen – jede
              Bella Apartments-Unterkunft ist auf Komfort, Konnektivität und Bequemlichkeit
              ausgelegt.
            </p>
          </div>

          {/* Environment image */}
          <div className="mt-10 rounded-2xl overflow-hidden aspect-[16/9] relative"
            style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
            <img
              src="/environment-beach.jpeg"
              alt="Strände von Kaštel Štafilić"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E171B]/10 to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-full bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-[#5F7568]">
              🏖️ Strände von Kaštel Štafilić
            </div>
          </div>

          <div className="mt-12 space-y-6">
            <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-[#FAF9F5] p-8"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
              <h3 className="font-medium text-[#0E171B] mb-4">Unsere Unterkünfte</h3>
              <div className="space-y-2 text-[#8E897E]">
                <p><strong className="text-[#0E171B] font-medium">Standort:</strong></p>
                <p>Njiva Sv. Petra 39<br />21217 Kaštel Štafilić, Kroatien</p>
                <p className="mt-2 text-sm text-[#8E897E]/60">2 Premium-Studio-Apartments zur Buchung verfügbar.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-[#FAF9F5] p-8"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
              <h3 className="font-medium text-[#0E171B] mb-4">Verwaltung</h3>
              <div className="space-y-2 text-[#8E897E]">
                <p><strong className="text-[#0E171B] font-medium">Firmensitz:</strong></p>
                <p>Bella Apartments GbR<br />Habichtsteiner Weg 15<br />34317 Habichtswald-Ehlen, Deutschland</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const features = [
  {
    title: "Erste Lage",
    description:
      "Übernachten Sie in Kaštel Štafilić, einer ruhigen Küstenstadt nur wenige Minuten von der UNESCO-Altstadt Trogir und kurze Fahrt vom Flughafen Split entfernt.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    title: "Nahtlose Buchung",
    description:
      "Echtzeit-Verfügbarkeit, sofortige Bestätigung und sichere Zahlungen. Keine Doppelbuchungen – garantiert.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Premium-Komfort",
    description:
      "Jedes Studio ist mit modernen Möbeln, voll ausgestatteten Küchen und High-Speed-WLAN ausgestattet – ideal für Urlauber und Geschäftsreisende.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-[#FAF9F5]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B]">
            Warum Bella Apartments?
          </h2>
          <p className="mt-4 text-lg text-[#8E897E] font-light">
            Von erstklassigen dalmatinischen Lagen bis hin zu professioneller
            Zuverlässigkeit – alles für einen perfekten Aufenthalt.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8 transition-all duration-500 hover:translate-y-[-2px]"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F2ED] text-[#5F7568]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium text-[#0E171B]">
                {feature.title}
              </h3>
              <p className="mt-3 text-[#8E897E] leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
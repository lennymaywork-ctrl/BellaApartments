export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-stone-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Über Bella Apartments
          </h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-stone-600">
            <p>
              Bella Apartments ist eine moderne Plattform für Ferienwohnungen,
              die sich auf exklusive Studio-Apartments an der atemberaubenden
              dalmatinischen Küste spezialisiert hat. Unsere Unterkünfte befinden sich in{" "}
              <strong className="text-stone-900">Kaštel Štafilić</strong>, einer
              charmanten Küstenstadt, die perfekt zwischen der historischen Stadt{" "}
              <strong className="text-stone-900">Trogir</strong> (UNESCO-Weltkulturerbe)
              und{" "}
              <strong className="text-stone-900">Split</strong>, Kroatiens
              pulsierender zweitgrößter Stadt, gelegen ist.
            </p>
            <p>
              Ob Sie als Urlauber sonnige Tage an der Adria verbringen oder als
              Geschäftsreisender eine zuverlässige Basis suchen – jede Bella
              Apartments-Unterkunft ist auf Komfort, Konnektivität und Bequemlichkeit
              ausgelegt.
            </p>
            <p>
              Für Eigentümer bieten wir datengestützte Management-Tools,
              Echtzeit-Verfügbarkeitssynchronisation und sichere internationale
              Zahlungsabwicklung – für ein nahtloses, profitables Immobilienmanagement.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-stone-900 mb-4">
                Unsere Unterkünfte
              </h3>
              <div className="space-y-2 text-stone-600">
                <p>
                  <strong className="text-stone-700">Adresse:</strong>
                </p>
                <p>
                  Njiva Sv. Petra 39
                  <br />
                  21217 Kaštel Štafilić, Kroatien
                </p>
                <p className="mt-2 text-sm text-stone-500">
                  2 Premium-Studio-Apartments zur Buchung verfügbar.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <h3 className="text-lg font-semibold text-stone-900 mb-4">
                Verwaltung
              </h3>
              <div className="space-y-2 text-stone-600">
                <p>
                  <strong className="text-stone-700">Firmensitz:</strong>
                </p>
                <p>
                  Bella Apartments GmbH
                  <br />
                  Am Hegeberg 2
                  <br />
                  34317 Habichtswald-Ehlen, Deutschland
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
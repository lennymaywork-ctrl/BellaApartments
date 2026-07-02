export default function PropertyShowcase() {
  return (
    <section id="properties" className="py-24 sm:py-32 bg-stone-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Unsere zwei exklusiven Studios
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Zwei wunderschön eingerichtete Apartments in einer erstklassigen Lage —{" "}
            <strong className="text-stone-900">Kaštel Štafilić</strong>.
            Jedes mit eigenem Charakter, beide mit dem gleichen Komfortversprechen.
          </p>
          <p className="mt-2 text-sm text-stone-400">
            Obala kralja Tomislava 15, 21217 Kaštel Štafilić, Kroatien
          </p>
        </div>

        {/* ——— SUNSET STUDIO ——— */}
        <div className="mx-auto max-w-5xl mb-20" id="sunset-studio">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Image area */}
            <div className="lg:col-span-3 rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100 via-teal-50 to-orange-100 aspect-[4/3] flex items-center justify-center relative shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <span className="text-8xl opacity-50">🌅</span>
              <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-teal-800 shadow-sm">
                ★ 4.9
              </span>
              <span className="absolute top-4 right-4 rounded-full bg-teal-700 px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
                Sunset Studio
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-stone-600">
                🌊 Meerblick · Balkon
              </span>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
                  Premium-Auswahl
                </span>
                <h3 className="text-2xl font-bold text-stone-900 mt-1">
                  Sunset Studio
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Bis zu 2 Gäste · 1 Schlafzimmer · 1 Badezimmer
                </p>
              </div>

              <p className="text-stone-600 leading-relaxed">
                Ein charmantes Studio-Apartment mit atemberaubendem Sonnenuntergangsblick
                auf die Adria. Ruhig gelegen in Kaštel Štafilić, nur 10 Autominuten von
                Trogir und 20 Minuten vom Flughafen Split entfernt. Mit privatem Balkon,
                voll ausgestatteter Küchenzeile und modernem Badezimmer.
              </p>

              {/* Room Layout */}
              <div className="rounded-xl bg-white border border-stone-200 p-4">
                <h4 className="font-semibold text-stone-900 text-sm mb-2">Raumaufteilung</h4>
                <ul className="text-xs text-stone-600 space-y-1.5">
                  <li><strong>Schlafbereich:</strong> Kingsize-Bett mit hochwertiger Bettwäsche</li>
                  <li><strong>Wohnbereich:</strong> Gemütliche Sitzecke mit Sesseln mit Meerblick</li>
                  <li><strong>Küchenzeile:</strong> Mikrowelle, Induktionskochfeld, Kühlschrank, Nespresso Vertuo</li>
                  <li><strong>Balkon:</strong> Private Sitzgelegenheit für 2 mit Adria-Blick</li>
                  <li><strong>Badezimmer:</strong> Regendusche mit Bio-Pflegeprodukten</li>
                </ul>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="text-sm font-semibold text-stone-900 mb-2">Ausstattung</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "WLAN",
                    "Klimaanlage",
                    "Meerblick",
                    "Balkon",
                    "Küchenzeile",
                    "Smart-TV",
                    "Kostenloser Parkplatz",
                    "Waschmaschine",
                  ].map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-teal-100 text-teal-800 px-3 py-1 text-xs font-medium"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nearby Landmarks */}
              <div className="text-xs text-stone-500">
                <p className="font-medium text-stone-700 mb-1">In der Nähe:</p>
                <p>🏖️ Kiesstrand (2 Min.) · 🌳 1500 Jahre alter Olivenbaum (5 Min.) · 🏛️ Altstadt Trogir (10 Min. mit dem Auto)</p>
              </div>

              {/* Pricing & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                <div>
                  <span className="text-3xl font-bold text-teal-700">
                    €120
                  </span>
                  <span className="text-sm text-stone-400 ml-1">/Nacht</span>
                </div>
                <a
                  href="https://buy.stripe.com/eVq8wP9AO7ma98b2tG5gc06"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
                >
                  Jetzt buchen — €120 Anzahlung
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ——— MARINA VIEW ——— */}
        <div className="mx-auto max-w-5xl mb-20" id="marina-view">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Details (reversed order on desktop for visual variety) */}
            <div className="lg:col-span-2 space-y-5 lg:order-1 order-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
                  Platzwahl
                </span>
                <h3 className="text-2xl font-bold text-stone-900 mt-1">
                  Marina View Apartment
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Bis zu 3 Gäste · 1 Schlafzimmer · 1 Badezimmer
                </p>
              </div>

              <p className="text-stone-600 leading-relaxed">
                Modernes Ein-Schlafzimmer-Apartment mit Blick auf die Marina der Kaštela-Bucht.
                Hell und luftig mit bodentiefen Fenstern. In fußläufiger Entfernung zu
                Restaurants, Cafés und der Uferpromenade. Ideal für Paare oder kleine
                Familien, die die dalmatinische Küste erkunden.
              </p>

              {/* Room Layout */}
              <div className="rounded-xl bg-white border border-stone-200 p-4">
                <h4 className="font-semibold text-stone-900 text-sm mb-2">Raumaufteilung</h4>
                <ul className="text-xs text-stone-600 space-y-1.5">
                  <li><strong>Wohnzimmer:</strong> Großes Sofa (Schlafcouch), Esstisch für 4, bodentiefe Fenster</li>
                  <li><strong>Schlafzimmer:</strong> Queensize-Bett mit Arbeitsbereich</li>
                  <li><strong>Küche:</strong> Vollausstattung mit Backofen, Geschirrspüler, De'Longhi Magnifica Espressomaschine</li>
                  <li><strong>Badezimmer:</strong> Glaseingelassene Duschkabine mit hochwertigen Armaturen</li>
                  <li><strong>Außenbereich:</strong> Gemeinsamer Gartenbereich mit Grillmöglichkeit</li>
                </ul>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="text-sm font-semibold text-stone-900 mb-2">Ausstattung</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "WLAN",
                    "Klimaanlage",
                    "Marina-Blick",
                    "Voll ausgestattete Küche",
                    "Smart-TV",
                    "Kostenloser Parkplatz",
                    "Grill",
                    "Gartenzugang",
                  ].map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-teal-100 text-teal-800 px-3 py-1 text-xs font-medium"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nearby Landmarks */}
              <div className="text-xs text-stone-500">
                <p className="font-medium text-stone-700 mb-1">In der Nähe:</p>
                <p>🚤 Uferpromenade (1 Min.) · ⚓ Marina Kaštela (4 Min.) · 🛒 Tommy Supermarkt (5 Min.)</p>
              </div>

              {/* Pricing & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-200">
                <div>
                  <span className="text-3xl font-bold text-teal-700">
                    €150
                  </span>
                  <span className="text-sm text-stone-400 ml-1">/Nacht</span>
                </div>
                <a
                  href="https://buy.stripe.com/4gMcN59AOeOC4RVd8k5gc07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
                >
                  Jetzt buchen — €150 Anzahlung
                </a>
              </div>
            </div>

            {/* Image area */}
            <div className="lg:col-span-3 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 via-teal-50 to-sky-100 aspect-[4/3] flex items-center justify-center relative shadow-lg lg:order-2 order-1">
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <span className="text-8xl opacity-50">⛵</span>
              <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-teal-800 shadow-sm">
                ★ 4.8
              </span>
              <span className="absolute top-4 right-4 rounded-full bg-teal-700 px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
                Marina View
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-stone-600">
                🚤 Marina-Blick · Garten
              </span>
            </div>
          </div>
        </div>

        {/* Location context card */}
        <div className="mx-auto max-w-3xl mb-20 rounded-2xl bg-white border border-stone-200 p-8 shadow-sm">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-stone-900">
              Beide Unterkünfte an einer erstklassigen Adresse
            </h3>
            <p className="mt-3 text-stone-600">
              <strong>Obala kralja Tomislava 15</strong>, 21217 Kaštel Štafilić
              — eine ruhige Küstenstadt zwischen{" "}
              <strong>Trogir</strong> (UNESCO, 10 Min.) und{" "}
              <strong>Split</strong> (20 Min.). Der Flughafen Split ist nur 15 Minuten
              entfernt. Genießen Sie das Beste Dalmatiens: kristallklares Wasser,
              historische Altstädte und authentische mediterrane Küche.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
              <div className="rounded-lg bg-stone-50 p-3">
                <p className="font-semibold text-stone-900">📍 Trogir</p>
                <p className="text-stone-500">10 Min. mit dem Auto</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-3">
                <p className="font-semibold text-stone-900">📍 Split</p>
                <p className="text-stone-500">20 Min. mit dem Auto</p>
              </div>
              <div className="rounded-lg bg-stone-50 p-3">
                <p className="font-semibold text-stone-900">✈️ Flughafen</p>
                <p className="text-stone-500">15 Min. mit dem Auto</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function GuestGuides() {
  return (
    <section id="guides" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Gästeführer
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Alles, was Sie für einen unvergesslichen Aufenthalt an der dalmatinischen Küste brauchen.
          </p>
        </div>

        <div className="mx-auto max-w-5xl space-y-8">
          {/* ——— Beaches ——— */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-8">
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              🏖️ Strandführer Kaštel Štafilić
            </h3>
            <p className="text-stone-600 text-sm mb-4">
              Entdecken Sie die schönsten Plätze, um das kristallklare Wasser der Adria direkt vor Ihrer Haustür zu genießen.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">1. Gabine-Strand</h4>
                <p className="text-xs text-stone-500 mt-1">Feiner Kies, klares flaches Wasser, Pinienbäume</p>
                <p className="text-xs text-teal-700 mt-1">🏖️ Strandbars · Umkleidekabinen · Restaurants</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">2. Resnik-Strand</h4>
                <p className="text-xs text-stone-500 mt-1">Langer Kieselabschnitt, familienfreundlich</p>
                <p className="text-xs text-teal-700 mt-1">🎾 Tennis · Wassersport · Imbisse</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">3. Divulje-Strand</h4>
                <p className="text-xs text-stone-500 mt-1">Breite Kiesfläche, atemberaubende Sonnenuntergänge</p>
                <p className="text-xs text-teal-700 mt-1">🌅 Ruhig · Geräumig · In Flughafennähe</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">4. Biliškov-Strand</h4>
                <p className="text-xs text-stone-500 mt-1">Verstecktes Juwel, Mischung aus Fels und Kies</p>
                <p className="text-xs text-teal-700 mt-1">🤫 Friedlich · Romantisch · Sauberes Wasser</p>
              </div>
            </div>
          </div>

          {/* ——— Transport ——— */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-8">
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              🚌 Transportführer
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">🚌 Buslinie 37</h4>
                <p className="text-xs text-stone-500 mt-1">Lebensader der Region – verbindet Split und Trogir über Kaštela</p>
                <p className="text-xs text-stone-400 mt-1">Alle 20 Min. · Fahrer (bar) · 10 Min. Fußweg bergauf</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">🚕 Uber & Bolt</h4>
                <p className="text-xs text-stone-500 mt-1">Am besten vom Flughafen zu den Unterkünften</p>
                <p className="text-xs text-stone-400 mt-1">Weit verbreitet · Kostengünstig · App-basiert</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">✈️ Flughafenshuttle</h4>
                <p className="text-xs text-stone-500 mt-1">Direktbus: Flughafen ↔ Split Busbahnhof</p>
                <p className="text-xs text-stone-400 mt-1">Pleso Prijevoz · Nur für Split-Zentrum</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">🚗 Mietwagen</h4>
                <p className="text-xs text-stone-500 mt-1">Kostenlose Parkplätze an beiden Studios</p>
                <p className="text-xs text-stone-400 mt-1">Empfohlen für Krka und Hinterland · Früh buchen im Sommer</p>
              </div>
            </div>
          </div>

          {/* ——— Emergency ——— */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              🆘 Notfall- und wichtige Kontakte
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-white p-4 border border-amber-100">
                <h4 className="font-semibold text-stone-900 text-sm">Notrufnummern</h4>
                <ul className="text-xs text-stone-600 mt-2 space-y-1">
                  <li><strong>112</strong> — Europaweiter Notruf</li>
                  <li><strong>192</strong> — Polizei</li>
                  <li><strong>193</strong> — Feuerwehr</li>
                  <li><strong>194</strong> — Krankenwagen</li>
                  <li><strong>195</strong> — Seenotrettung</li>
                </ul>
              </div>
              <div className="rounded-xl bg-white p-4 border border-amber-100">
                <h4 className="font-semibold text-stone-900 text-sm">Gesundheitsdienste</h4>
                <ul className="text-xs text-stone-600 mt-2 space-y-1">
                  <li><strong>Apotheke:</strong> Obala kralja Tomislava 1</li>
                  <li><strong>Notfallambulanz:</strong> Gesundheitszentrum Trogir</li>
                  <li>📞 +385 21 881 461</li>
                </ul>
              </div>
              <div className="rounded-xl bg-white p-4 border border-amber-100">
                <h4 className="font-semibold text-stone-900 text-sm">Bella Apartments Support</h4>
                <ul className="text-xs text-stone-600 mt-2 space-y-1">
                  <li>📧 support@bella-apartments.de</li>
                  <li><strong>Zentrale:</strong> Am Hegeberg 2</li>
                  <li>34317 Habichtswald-Ehlen</li>
                  <li>Deutschland</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ——— Appliance Quick Reference ——— */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-8">
            <h3 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              🔧 Geräte-Kurzreferenz
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">☕ Sunset Studio — Nespresso Vertuo</h4>
                <ol className="text-xs text-stone-600 mt-2 space-y-1 list-decimal list-inside">
                  <li>Wassertank füllen (Leitungswasser ist in Kroatien trinkbar)</li>
                  <li>Einstecken, warten bis Licht aufhört zu blinken (~30 Sek.)</li>
                  <li>Hebel anheben, Kapsel einlegen, Hebel schließen</li>
                  <li>Oberen Knopf drücken — automatischer Brühvorgang basierend auf Barcode</li>
                </ol>
                <p className="text-xs text-stone-400 mt-2">Klimaanlage: LG Silent Series — Fernbedienung nutzen, 22-24°C einstellen, Nachtmodus verfügbar</p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-stone-100">
                <h4 className="font-semibold text-stone-900 text-sm">☕ Marina View — De'Longhi Magnifica</h4>
                <ol className="text-xs text-stone-600 mt-2 space-y-1 list-decimal list-inside">
                  <li>Bohnenbehälter und Wassertank prüfen</li>
                  <li>Einschalten, auf automatischen Spülvorgang warten</li>
                  <li>Drehregler für Kaffeestärke einstellen</li>
                  <li>Taste für einfachen/doppelten Espresso drücken — frischer Espresso!</li>
                </ol>
                <p className="text-xs text-stone-400 mt-2">Klimaanlage: Daikin Multi-Split — Jeder Raum hat eigene Fernbedienung, Kühl-Modus bei 23°C</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

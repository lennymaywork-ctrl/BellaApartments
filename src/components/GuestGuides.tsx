export default function GuestGuides() {
  return (
    <section id="guides" className="py-24 sm:py-32 bg-[#FAF9F5]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B]">
            Gästeführer
          </h2>
          <p className="mt-4 text-lg text-[#8E897E] font-light">
            Alles, was Sie für einen unvergesslichen Aufenthalt an der dalmatinischen Küste brauchen.
          </p>
        </div>

        <div className="mx-auto max-w-5xl space-y-8">
          {/* Beaches */}
          <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8"
            style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
            <h3 className="font-serif text-2xl font-light text-[#0E171B] mb-4 flex items-center gap-2">
              🏖️ Strandführer Kaštel Štafilić
            </h3>
            <p className="text-[#8E897E] text-sm mb-4 font-light">
              Entdecken Sie die schönsten Plätze, um das kristallklare Wasser der Adria direkt vor Ihrer Haustür zu genießen.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {name:"Gabine-Strand",desc:"Feiner Kies, klares flaches Wasser, Pinienbäume",tags:"🏖️ Strandbars · Umkleidekabinen · Restaurants"},
                {name:"Resnik-Strand",desc:"Langer Kieselabschnitt, familienfreundlich",tags:"🎾 Tennis · Wassersport · Imbisse"},
                {name:"Divulje-Strand",desc:"Breite Kiesfläche, atemberaubende Sonnenuntergänge",tags:"🌅 Ruhig · Geräumig · In Flughafennähe"},
                {name:"Biliškov-Strand",desc:"Verstecktes Juwel, Mischung aus Fels und Kies",tags:"🤫 Friedlich · Romantisch · Sauberes Wasser"},
              ].map((b) => (
                <div key={b.name} className="rounded-xl bg-[#FAF9F5] p-4 border border-[rgba(142,137,126,0.12)]">
                  <h4 className="font-medium text-[#0E171B] text-sm">{b.name}</h4>
                  <p className="text-xs text-[#8E897E] mt-1">{b.desc}</p>
                  <p className="text-xs text-[#5F7568] mt-1">{b.tags}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transport */}
          <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8"
            style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
            <h3 className="font-serif text-2xl font-light text-[#0E171B] mb-4 flex items-center gap-2">
              🚌 Transportführer
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {name:"🚌 Buslinie 37",desc:"Lebensader der Region – verbindet Split und Trogir über Kaštela",sub:"Alle 20 Min. · Fahrer (bar) · 10 Min. Fußweg bergauf"},
                {name:"🚕 Uber & Bolt",desc:"Am besten vom Flughafen zu den Unterkünften",sub:"Weit verbreitet · Kostengünstig · App-basiert"},
                {name:"✈️ Flughafenshuttle",desc:"Direktbus: Flughafen ↔ Split Busbahnhof",sub:"Pleso Prijevoz · Nur für Split-Zentrum"},
                {name:"🚗 Mietwagen",desc:"Kostenlose Parkplätze an beiden Studios",sub:"Empfohlen für Krka und Hinterland · Früh buchen im Sommer"},
              ].map((t) => (
                <div key={t.name} className="rounded-xl bg-[#FAF9F5] p-4 border border-[rgba(142,137,126,0.12)]">
                  <h4 className="font-medium text-[#0E171B] text-sm">{t.name}</h4>
                  <p className="text-xs text-[#8E897E] mt-1">{t.desc}</p>
                  <p className="text-xs text-[#8E897E]/60 mt-1">{t.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency */}
          <div className="rounded-2xl border border-[#C5A880]/30 bg-[#F5F2ED] p-8">
            <h3 className="font-serif text-2xl font-light text-[#0E171B] mb-4 flex items-center gap-2">
              🆘 Notfall- und wichtige Kontakte
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-white p-4 border border-[rgba(142,137,126,0.12)]">
                <h4 className="font-medium text-[#0E171B] text-sm">Notrufnummern</h4>
                <ul className="text-xs text-[#8E897E] mt-2 space-y-1">
                  <li><strong className="text-[#0E171B]">112</strong> — Europaweiter Notruf</li>
                  <li><strong className="text-[#0E171B]">192</strong> — Polizei</li>
                  <li><strong className="text-[#0E171B]">193</strong> — Feuerwehr</li>
                  <li><strong className="text-[#0E171B]">194</strong> — Krankenwagen</li>
                  <li><strong className="text-[#0E171B]">195</strong> — Seenotrettung</li>
                </ul>
              </div>
              <div className="rounded-xl bg-white p-4 border border-[rgba(142,137,126,0.12)]">
                <h4 className="font-medium text-[#0E171B] text-sm">Gesundheitsdienste</h4>
                <ul className="text-xs text-[#8E897E] mt-2 space-y-1">
                  <li><strong className="text-[#0E171B]">Apotheke:</strong> Obala kralja Tomislava 1</li>
                  <li><strong className="text-[#0E171B]">Notfallambulanz:</strong> Gesundheitszentrum Trogir</li>
                  <li>📞 +385 21 881 461</li>
                </ul>
              </div>
              <div className="rounded-xl bg-white p-4 border border-[rgba(142,137,126,0.12)]">
                <h4 className="font-medium text-[#0E171B] text-sm">Bella Apartments Support</h4>
                <ul className="text-xs text-[#8E897E] mt-2 space-y-1">
                  <li>📧 support@bella-apartments.de</li>
                  <li><strong className="text-[#0E171B]">Zentrale:</strong> Habichtsteiner Weg 15</li>
                  <li>34317 Habichtswald-Ehlen</li>
                  <li>Deutschland</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Appliance Reference */}
          <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8"
            style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
            <h3 className="font-serif text-2xl font-light text-[#0E171B] mb-4 flex items-center gap-2">
              🔧 Geräte-Kurzreferenz
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#FAF9F5] p-4 border border-[rgba(142,137,126,0.12)]">
                <h4 className="font-medium text-[#0E171B] text-sm">☕ Bella Sol — Nespresso Vertuo</h4>
                <ol className="text-xs text-[#8E897E] mt-2 space-y-1 list-decimal list-inside">
                  <li>Wassertank füllen (Leitungswasser ist in Kroatien trinkbar)</li>
                  <li>Einstecken, warten bis Licht aufhört zu blinken (~30 Sek.)</li>
                  <li>Hebel anheben, Kapsel einlegen, Hebel schließen</li>
                  <li>Oberen Knopf drücken — automatischer Brühvorgang</li>
                </ol>
                <p className="text-xs text-[#8E897E]/60 mt-2">Klimaanlage: LG Silent Series — Fernbedienung nutzen, 22-24°C, Nachtmodus</p>
              </div>
              <div className="rounded-xl bg-[#FAF9F5] p-4 border border-[rgba(142,137,126,0.12)]">
                <h4 className="font-medium text-[#0E171B] text-sm">☕ Bella Vista — De'Longhi Magnifica</h4>
                <ol className="text-xs text-[#8E897E] mt-2 space-y-1 list-decimal list-inside">
                  <li>Bohnenbehälter und Wassertank prüfen</li>
                  <li>Einschalten, auf automatischen Spülvorgang warten</li>
                  <li>Drehregler für Kaffeestärke einstellen</li>
                  <li>Taste für einfachen/doppelten Espresso drücken</li>
                </ol>
                <p className="text-xs text-[#8E897E]/60 mt-2">Klimaanlage: Daikin Multi-Split — Kühl-Modus bei 23°C</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import React, { useState } from "react";
import Tabs from "@/components/ui/Tabs";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

export default function GuestGuides() {
  const [activeTab, setActiveTab] = useState("alle");

  const tabOptions = [
    { id: "alle", label: "🔍 Alle Guides" },
    { id: "handbuch", label: "🏠 Studio-Handbuch" },
    { id: "lokal", label: "🍽️ Lokale Empfehlungen" },
    { id: "anreise", label: "🚗 Anreise & Parken" },
  ];

  // Mock-style guide data grouped by category
  const guides = [
    {
      id: "nespresso",
      category: "handbuch",
      title: "Nespresso Vertuo Bedienung",
      description: "Sunset Studio Kaffeemaschine",
      content: (
        <ol className="text-xs text-stone-600 mt-2 space-y-2 list-decimal list-inside font-light">
          <li>Wassertank füllen (Leitungswasser ist in Kroatien absolut trinkbar).</li>
          <li>Einstecken und einschalten — warten, bis das Licht konstant leuchtet (~30 Sek.).</li>
          <li>Hebel anheben, Kapsel einlegen, Hebel fest schließen.</li>
          <li>Oberen Knopf drücken — die Maschine liest den Barcode und brüht perfekt.</li>
        </ol>
      ),
      footer: "☕ Nespresso-Kapseln liegen für Sie bereit.",
    },
    {
      id: "delonghi",
      category: "handbuch",
      title: "De'Longhi Kaffeevollautomat",
      description: "Marina View Kaffeemaschine",
      content: (
        <ol className="text-xs text-stone-600 mt-2 space-y-2 list-decimal list-inside font-light">
          <li>Bohnenbehälter und Wassertank auf Füllstand prüfen.</li>
          <li>Einschalten, auf automatischen Spülvorgang warten.</li>
          <li>Drehregler für die gewünschte Kaffeestärke einstellen.</li>
          <li>Taste für einfachen oder doppelten Espresso drücken — frisch gemahlen!</li>
        </ol>
      ),
      footer: "☕ Kaffeebohnen sind frisch aufgefüllt.",
    },
    {
      id: "ac-units",
      category: "handbuch",
      title: "Klimaanlage & Komfort",
      description: "LG & Daikin Smart Cooling",
      content: (
        <p className="text-xs text-stone-600 mt-2 leading-relaxed font-light">
          <strong>Sunset Studio (LG Silent):</strong> Nutzen Sie die Fernbedienung, stellen Sie den Modus auf "Cool" und 22-24°C ein. Nutzen Sie den Nachtmodus für flüsterleisen Betrieb.<br />
          <strong>Marina View (Daikin Multi-Split):</strong> Jeder Raum hat eine eigene Fernbedienung. Bitte schließen Sie alle Fenster während der Kühlung, um die Umwelt zu schonen.
        </p>
      ),
      footer: "❄️ Klimaanlage ist in beiden Studios inklusive.",
    },
    {
      id: "konobas",
      category: "lokal",
      title: "Kulinarische Geheimtipps",
      description: "Authentische dalmatinische Küche",
      content: (
        <div className="space-y-3 mt-2">
          <div className="border-b border-stone-100 pb-2">
            <h5 className="text-xs font-semibold text-stone-800">1. Konoba Intrada — €€</h5>
            <p className="text-[11px] text-stone-500 font-light">Feiner Fisch und Fleischgerichte direkt am Meer. Traumhafter Sonnenuntergang.</p>
            <span className="text-[10px] text-[#C5A880]">🚶 3 Min. Fußweg</span>
          </div>
          <div className="border-b border-stone-100 pb-2">
            <h5 className="text-xs font-semibold text-stone-800">2. Konoba Kula — €€</h5>
            <p className="text-[11px] text-stone-500 font-light">Uralte Taverne. Bestellen Sie die traditionelle "Peka" 1 Tag im Voraus.</p>
            <span className="text-[10px] text-[#C5A880]">🚶 8 Min. Fußweg</span>
          </div>
          <div>
            <h5 className="text-xs font-semibold text-stone-800">3. Strandbar Gabine — €</h5>
            <p className="text-[11px] text-stone-500 font-light">Kühle Drinks, kroatisches Bier und kleine Snacks direkt am Kiesstrand.</p>
            <span className="text-[10px] text-[#C5A880]">🚶 5 Min. Fußweg</span>
          </div>
        </div>
      ),
      footer: "🍽️ Reservierung wird im Sommer dringend empfohlen.",
    },
    {
      id: "beaches",
      category: "lokal",
      title: "Strandführer Kaštela",
      description: "Feine Kieselstrände & klares Wasser",
      content: (
        <div className="space-y-2 mt-2">
          <p className="text-xs text-stone-600 font-light">
            <strong>Gabine-Strand:</strong> Unser Hausstrand. Feiner Kies, flaches Wasser, schattenspendende Pinienbäume und tolle Strandbars. (🚶 2 Min. Fußweg).
          </p>
          <p className="text-xs text-stone-600 font-light">
            <strong>Resnik-Strand:</strong> Langer Kieselstrand, perfekt für Familien. Bietet kleine Tennisplätze und Wassersportangebote. (🚗 5 Min. Fahrt).
          </p>
        </div>
      ),
      footer: "🏖️ Das Wasser ist im Sommer glasklar.",
    },
    {
      id: "bus37",
      category: "anreise",
      title: "Buslinie 37 (Split ↔ Trogir)",
      description: "Öffentlicher Nahverkehr an der Küste",
      content: (
        <p className="text-xs text-stone-600 mt-2 leading-relaxed font-light">
          Die Buslinie 37 ist die Lebensader der Region und verbindet Split und Trogir im 20-Minuten-Takt. Die Haltestelle ist ca. 10 Gehminuten leicht bergauf von den Studios entfernt. Fahrkarten können bar beim Fahrer gekauft werden.
        </p>
      ),
      footer: "🚌 Günstige und einfache Verbindung.",
    },
    {
      id: "parking",
      category: "anreise",
      title: "Parken & Sicherheit",
      description: "Kostenlose Privatparkplätze",
      content: (
        <p className="text-xs text-stone-600 mt-2 leading-relaxed font-light">
          Jedem Studio steht ein privater, kostenloser Parkplatz direkt am Grundstück zur Verfügung. Das Parkplatzareal ist videoüberwacht und durch eine automatische Schranke geschützt. Den Pin-Code für die Schranke erhalten Sie am Anreisetag.
        </p>
      ),
      footer: "🚗 Keine vorherige Reservierung erforderlich.",
    },
  ];

  const filteredGuides =
    activeTab === "alle"
      ? guides
      : guides.filter((guide) => guide.category === activeTab);

  return (
    <section id="guides" className="py-24 sm:py-32 bg-white border-t border-[rgba(142,137,126,0.12)]">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Editorial Title Section */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="font-sans uppercase tracking-widest font-semibold text-xs text-[#C5A880]">
            Information Hub
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0E171B] tracking-tight mt-2">
            Ihr exklusiver Gästeführer
          </h2>
          <p className="mt-4 font-sans text-stone-600 font-light leading-relaxed text-base sm:text-lg">
            Alles Wissenswerte für einen vollkommen sorglosen Aufenthalt an der sonnigen Adriaküste.
            Erkunden Sie unsere bebilderten Handbücher und lokalen Geheimtipps.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="max-w-4xl mx-auto mb-12">
          <Tabs
            options={tabOptions}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id)}
          />
        </div>

        {/* Magazine-Style Guide Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredGuides.map((guide) => (
            <Card
              key={guide.id}
              hoverEffect={true}
              className="border-[rgba(142,137,126,0.12)] bg-[#FAF9F5]/40 flex flex-col justify-between"
            >
              <div>
                <CardHeader className="mb-4">
                  <span className="font-sans uppercase tracking-widest font-semibold text-[9px] text-[#C5A880]">
                    {guide.category === "handbuch"
                      ? "Studio-Handbuch"
                      : guide.category === "lokal"
                      ? "Lokale Empfehlung"
                      : "Anreise & Parken"}
                  </span>
                  <CardTitle className="text-xl mt-1 font-serif text-[#0E171B]">
                    {guide.title}
                  </CardTitle>
                  <CardDescription className="text-stone-400 text-xs mt-0.5">
                    {guide.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="mb-6">
                  {guide.content}
                </CardContent>
              </div>

              <CardFooter className="pt-4 border-t border-[rgba(142,137,126,0.12)] flex flex-col items-start gap-3 mt-auto">
                <span className="text-[11px] text-[#5F7568] font-medium">
                  {guide.footer}
                </span>
                
                {/* Floating Chat Trigger Hint */}
                <div className="flex items-center gap-1.5 text-[10px] text-stone-400 border-t border-stone-100/50 pt-2 w-full mt-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5A880]" />
                  <span>Fragen dazu? Fragen Sie <strong className="text-[#0E171B] font-semibold">Bella AI</strong></span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Emergency Section - Beautiful high-density container */}
        <div className="mx-auto max-w-4xl mt-20 rounded-2xl border border-[rgba(168,82,68,0.2)] bg-[#FAF9F5] p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-2 w-2 rounded-full bg-[#A85244] animate-ping" />
            <span className="font-serif text-2xl font-normal text-[#0E171B]">
              🚨 Wichtige Kontakte & Notfälle
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#A85244]">Notrufnummern</h4>
              <ul className="text-xs text-stone-600 space-y-2 font-light">
                <li className="flex justify-between border-b border-stone-200/50 pb-1">
                  <span className="font-semibold text-stone-800">112</span>
                  <span>Zentraler Notruf (Europa)</span>
                </li>
                <li className="flex justify-between border-b border-stone-200/50 pb-1">
                  <span className="font-semibold text-stone-800">192</span>
                  <span>Polizei</span>
                </li>
                <li className="flex justify-between pb-1">
                  <span className="font-semibold text-stone-800">194</span>
                  <span>Krankenwagen</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#0E171B]">Medizinische Versorgung</h4>
              <ul className="text-xs text-stone-600 space-y-2 font-light">
                <li className="flex flex-col border-b border-stone-200/50 pb-1">
                  <span className="font-semibold text-stone-800">Apotheke (Ljekarna)</span>
                  <span className="text-stone-500">Obala kralja Tomislava 1</span>
                </li>
                <li className="flex flex-col pb-1">
                  <span className="font-semibold text-stone-800">Gesundheitszentrum Trogir</span>
                  <span className="text-stone-500">📞 +385 21 881 461 (Notfallambulanz)</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#C5A880]">Bella Apartments Support</h4>
              <ul className="text-xs text-stone-600 space-y-2 font-light">
                <li className="flex flex-col border-b border-stone-200/50 pb-1">
                  <span className="font-semibold text-stone-800">E-Mail Support</span>
                  <span className="text-[#0E171B]">support@bella-apartments.de</span>
                </li>
                <li className="flex flex-col pb-1">
                  <span className="font-semibold text-stone-800">Verwaltungssitz (Deutschland)</span>
                  <span className="text-stone-500 text-[11px]">Am Hegeberg 2, 34317 Habichtswald</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

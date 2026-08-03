"use client";

import { useState } from "react";
import AvailabilityCalendar from "./AvailabilityCalendar";
import Lightbox from "./Lightbox";

// Helper: encode filenames with Unicode/spaces for safe URLs
function img(path: string) { return path; }

// F1–F3: Bella Sol Klein Ansicht
const bellaSolImages = [
  { src: img("/Bett-Bella-Sol.JPG"), alt: "Bella Sol — Bett" },
  { src: img("/Kuechentische-Bella-Sol.JPG"), alt: "Bella Sol — Küchentische" },
  { src: img("/Schlafzimmer-Bella-Sol.JPG"), alt: "Bella Sol — Schlafzimmer" },
];

// F4–F17: Bella Vista Groß Ansicht (exakte Reihenfolge)
const bellaVistaImages = [
  { src: img("/Fernseher.JPG"), alt: "Bella Vista — Fernseher" },
  { src: img("/Balkon-einzeln.JPG"), alt: "Bella Vista — Balkon einzeln" },
  { src: img("/Bad.JPG"), alt: "Bella Vista — Bad" },
  { src: img("/Kueche.JPG"), alt: "Bella Vista — Küche" },
  { src: img("/Balkon-macht.JPG"), alt: "Bella Vista — Balkon macht" },
  { src: img("/Balkon-1.JPG"), alt: "Bella Vista — Balkon 1" },
  { src: img("/Balkon-2.JPG"), alt: "Bella Vista — Balkon 2" },
  { src: img("/Kastel-Stafilic.JPG"), alt: "Kaštel Štafilić" },
  { src: img("/Trogir.JPG"), alt: "Trogir" },
  { src: img("/Strand-4.JPG"), alt: "Strand 4" },
  { src: img("/Strand.JPG"), alt: "Strand" },
  { src: img("/Wintergarten-schoen.JPG"), alt: "Wintergarten schön" },
  { src: img("/Satellit.JPG"), alt: "Satellit" },
  { src: img("/Standort.JPG"), alt: "Standort" },
];

// F5–F13: Szenerie Auswahl
const szenerieImages = [
  { src: img("/Balkon-einzeln.JPG"), alt: "Balkon einzeln" },
  { src: img("/Bad.JPG"), alt: "Bad" },
  { src: img("/Kueche.JPG"), alt: "Küche" },
  { src: img("/Balkon-macht.JPG"), alt: "Balkon macht" },
  { src: img("/Balkon-1.JPG"), alt: "Balkon 1" },
  { src: img("/Balkon-2.JPG"), alt: "Balkon 2" },
  { src: img("/Kastel-Stafilic.JPG"), alt: "Kaštel Štafilić" },
  { src: img("/Trogir.JPG"), alt: "Trogir" },
  { src: img("/Strand-4.JPG"), alt: "Strand 4" },
];

export default function PropertyShowcase() {
  const [lightbox, setLightbox] = useState<{ images: { src: string; alt: string }[]; index: number } | null>(null);

  return (
    <section id="properties" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B]">
            Unsere zwei exklusiven Studios
          </h2>
          <p className="mt-4 text-lg text-[#8E897E] font-light">
            Zwei wunderschön eingerichtete Apartments in einer erstklassigen Lage —{" "}
            <strong className="text-[#0E171B] font-medium">Kaštel Štafilić</strong>.
            Jedes mit eigenem Charakter, beide mit dem gleichen Komfortversprechen.
          </p>
          <p className="mt-2 text-sm text-[#8E897E]/60">
            Obala kralja Tomislava 15, 21217 Kaštel Štafilić, Kroatien
          </p>
        </div>

        {/* BELLA SOL */}
        <div className="mx-auto max-w-5xl mb-20" id="bella-sol">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div
              className="lg:col-span-3 rounded-2xl overflow-hidden aspect-[4/3] relative cursor-pointer group"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}
              onClick={() => setLightbox({ images: bellaSolImages, index: 0 })}
            >
              <img
                src={bellaSolImages[0].src}
                alt={bellaSolImages[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E171B]/30 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                <span className="rounded-full bg-white/90 backdrop-blur-sm px-4 py-2 text-sm font-medium text-[#0E171B] shadow-lg">
                  🔍 Vollbild öffnen
                </span>
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-[#5F7568] shadow-sm">
                ★ 4.9
              </span>
              <span className="absolute top-4 right-4 rounded-full bg-[#0E171B] px-4 py-1.5 text-sm font-medium text-white shadow-sm">
                Bella Sol
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#8E897E]">
                🌊 Meerblick · Balkon · {bellaSolImages.length} Bilder
              </span>
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#C5A880]">
                  Premium-Auswahl
                </span>
                <h3 className="font-serif text-3xl font-light text-[#0E171B] mt-1">
                  Bella Sol
                </h3>
                <p className="text-[#8E897E] text-sm mt-1">
                  Bis zu 4 Gäste · 1 Schlafzimmer · 1 Badezimmer
                </p>
              </div>

              <p className="text-[#8E897E] leading-relaxed font-light">
                Ein charmantes Studio-Apartment mit atemberaubendem Sonnenuntergangsblick
                auf die Adria. Ruhig gelegen in Kaštel Štafilić, nur 10 Autominuten von
                Trogir und 20 Minuten vom Flughafen Split entfernt. Mit privatem Balkon,
                voll ausgestatteter Küchenzeile und modernem Badezimmer.
              </p>

              {/* Secondary image gallery — clickable */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-xl overflow-hidden aspect-square cursor-pointer group"
                  onClick={() => setLightbox({ images: bellaSolImages, index: 1 })}
                >
                  <img
                    src={bellaSolImages[1].src}
                    alt={bellaSolImages[1].alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div
                  className="rounded-xl overflow-hidden aspect-square cursor-pointer group"
                  onClick={() => setLightbox({ images: bellaSolImages, index: 2 })}
                >
                  <img
                    src={bellaSolImages[2].src}
                    alt={bellaSolImages[2].alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4">
                <h4 className="font-medium text-[#0E171B] text-sm mb-2">Raumaufteilung</h4>
                <ul className="text-xs text-[#8E897E] space-y-1.5">
                  <li><strong className="text-[#0E171B]">Schlafbereich:</strong> Kingsize-Bett mit hochwertiger Bettwäsche</li>
                  <li><strong className="text-[#0E171B]">Wohnbereich:</strong> Gemütliche Sitzecke mit Sesseln mit Meerblick</li>
                  <li><strong className="text-[#0E171B]">Küchenzeile:</strong> Mikrowelle, Induktionskochfeld, Kühlschrank, Nespresso Vertuo</li>
                  <li><strong className="text-[#0E171B]">Balkon:</strong> Private Sitzgelegenheit für 2 mit Adria-Blick</li>
                  <li><strong className="text-[#0E171B]">Badezimmer:</strong> Regendusche mit Bio-Pflegeprodukten</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#0E171B] mb-2">Ausstattung</h4>
                <div className="flex flex-wrap gap-2">
                  {["WLAN","Klimaanlage","Meerblick","Balkon","Küchenzeile","Smart-TV","Kostenloser Parkplatz","Waschmaschine"].map((a) => (
                    <span key={a} className="rounded-full bg-[#F5F2ED] text-[#5F7568] px-3 py-1 text-xs font-medium">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-[#8E897E]">
                <p className="font-medium text-[#0E171B] mb-1">In der Nähe:</p>
                <p>🏖️ Kiesstrand (2 Min.) · 🌳 1500 Jahre alter Olivenbaum (5 Min.) · 🏛️ Altstadt Trogir (10 Min. mit dem Auto)</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[rgba(142,137,126,0.12)]">
                <div>
                  <span className="font-serif text-3xl text-[#0E171B]">€120</span>
                  <span className="text-sm text-[#8E897E] ml-1">/Nacht</span>
                </div>
                <a href="https://buy.stripe.com/eVq8wP9AO7ma98b2tG5gc06" target="_blank" rel="noopener noreferrer"
                  className="rounded-full bg-[#0E171B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a2a30] transition-all duration-300">
                  Jetzt buchen — €120 Anzahlung
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BELLA VISTA (formerly Bella Vista) */}
        <div className="mx-auto max-w-5xl mb-20" id="bella-vista">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2 space-y-5 lg:order-1 order-2">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#C5A880]">
                  Platzwahl
                </span>
                <h3 className="font-serif text-3xl font-light text-[#0E171B] mt-1">
                  Bella Vista
                </h3>
                <p className="text-[#8E897E] text-sm mt-1">
                  Bis zu 4 Gäste · 1 Schlafzimmer · 1 Badezimmer
                </p>
              </div>

              <p className="text-[#8E897E] leading-relaxed font-light">
                Modernes Ein-Schlafzimmer-Apartment mit Blick auf die Marina der Kaštela-Bucht.
                Hell und luftig mit bodentiefen Fenstern. In fußläufiger Entfernung zu
                Restaurants, Cafés und der Uferpromenade.
              </p>

              <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4">
                <h4 className="font-medium text-[#0E171B] text-sm mb-2">Raumaufteilung</h4>
                <ul className="text-xs text-[#8E897E] space-y-1.5">
                  <li><strong className="text-[#0E171B]">Wohnzimmer:</strong> Großes Sofa (Schlafcouch), Esstisch für 4, bodentiefe Fenster</li>
                  <li><strong className="text-[#0E171B]">Schlafzimmer:</strong> Queensize-Bett mit Arbeitsbereich</li>
                  <li><strong className="text-[#0E171B]">Küche:</strong> Vollausstattung mit Backofen, Geschirrspüler, De'Longhi Magnifica</li>
                  <li><strong className="text-[#0E171B]">Badezimmer:</strong> Glaseingelassene Duschkabine mit hochwertigen Armaturen</li>
                  <li><strong className="text-[#0E171B]">Außenbereich:</strong> Gemeinsamer Gartenbereich mit Grillmöglichkeit</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#0E171B] mb-2">Ausstattung</h4>
                <div className="flex flex-wrap gap-2">
                  {["WLAN","Klimaanlage","Marina-Blick","Voll ausgestattete Küche","Smart-TV","Kostenloser Parkplatz","Grill","Gartenzugang"].map((a) => (
                    <span key={a} className="rounded-full bg-[#F5F2ED] text-[#5F7568] px-3 py-1 text-xs font-medium">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-[#8E897E]">
                <p className="font-medium text-[#0E171B] mb-1">In der Nähe:</p>
                <p>🚤 Uferpromenade (1 Min.) · ⚓ Marina Kaštela (4 Min.) · 🛒 Tommy Supermarkt (5 Min.)</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[rgba(142,137,126,0.12)]">
                <div>
                  <span className="font-serif text-3xl text-[#0E171B]">€150</span>
                  <span className="text-sm text-[#8E897E] ml-1">/Nacht</span>
                </div>
                <a href="https://buy.stripe.com/4gMcN59AOeOC4RVd8k5gc07" target="_blank" rel="noopener noreferrer"
                  className="rounded-full bg-[#0E171B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a2a30] transition-all duration-300">
                  Jetzt buchen — €150 Anzahlung
                </a>
              </div>
            </div>

            <div
              className="lg:col-span-3 rounded-2xl overflow-hidden lg:order-2 order-1"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}
            >
              {/* Main preview image */}
              <div
                className="aspect-[4/3] relative cursor-pointer group"
                onClick={() => setLightbox({ images: bellaVistaImages, index: 0 })}
              >
                <img
                  src={bellaVistaImages[0].src}
                  alt={bellaVistaImages[0].alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E171B]/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <span className="rounded-full bg-white/90 backdrop-blur-sm px-4 py-2 text-sm font-medium text-[#0E171B] shadow-lg">
                    🔍 Vollbild öffnen
                  </span>
                </div>
                <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-[#5F7568] shadow-sm">
                  ★ 4.8
                </span>
                <span className="absolute top-4 right-4 rounded-full bg-[#0E171B] px-4 py-1.5 text-sm font-medium text-white shadow-sm">
                  Bella Vista
                </span>
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#8E897E]">
                  🏠 {bellaVistaImages.length} Bilder
                </span>
              </div>

              {/* Thumbnail grid: F5–F17 (skip index 0 which is the hero above) */}
              <div className="grid grid-cols-4 gap-1.5 p-1.5 bg-[#FAF9F5]">
                {bellaVistaImages.slice(1, 9).map((img, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-md overflow-hidden cursor-pointer group"
                    onClick={() => setLightbox({ images: bellaVistaImages, index: i + 1 })}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-1.5 px-1.5 pb-1.5 bg-[#FAF9F5]">
                {bellaVistaImages.slice(9).map((img, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-md overflow-hidden cursor-pointer group"
                    onClick={() => setLightbox({ images: bellaVistaImages, index: i + 9 })}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {i === bellaVistaImages.slice(9).length - 1 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-md">
                        <span className="text-white text-xs font-medium bg-black/50 rounded-full px-2 py-0.5">
                          +{bellaVistaImages.length - 9} weitere
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Szenerie / Umgebung — F5–F13 */}
        <div className="mx-auto max-w-5xl mb-20">
          <div className="text-center mb-8">
            <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#C5A880]">
              Szenerie
            </span>
            <h3 className="font-serif text-2xl font-light text-[#0E171B] mt-1">
              Umgebung &amp; Eindrücke
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {szenerieImages.map((img, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden aspect-[4/3] cursor-pointer group"
                onClick={() => setLightbox({ images: szenerieImages, index: i })}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Location card */}
        <div className="mx-auto max-w-3xl mb-20 rounded-2xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-8"
          style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
          <div className="text-center">
            <h3 className="font-serif text-xl font-light text-[#0E171B]">
              Beide Unterkünfte an einer erstklassigen Adresse
            </h3>
            <p className="mt-3 text-[#8E897E] font-light">
              <strong className="text-[#0E171B] font-medium">Obala kralja Tomislava 15</strong>, 21217 Kaštel Štafilić
              — eine ruhige Küstenstadt zwischen{" "}
              <strong className="text-[#0E171B] font-medium">Trogir</strong> (UNESCO, 10 Min.) und{" "}
              <strong className="text-[#0E171B] font-medium">Split</strong> (20 Min.). Der Flughafen Split ist nur 15 Minuten
              entfernt.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
              {[{city:"Trogir",time:"10 Min."},{city:"Split",time:"20 Min."},{city:"Flughafen",time:"15 Min."}].map((item) => (
                <div key={item.city} className="rounded-lg bg-white p-3 border border-[rgba(142,137,126,0.12)]">
                  <p className="font-medium text-[#0E171B]">📍 {item.city}</p>
                  <p className="text-[#8E897E]">{item.time} mit dem Auto</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Availability Calendar */}
        <div className="mx-auto max-w-md mb-20">
          <AvailabilityCalendar />
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
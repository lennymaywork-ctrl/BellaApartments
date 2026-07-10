import Link from "next/link";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

export default function PropertyShowcase() {
  return (
    <section id="properties" className="py-24 sm:py-32 bg-[#FAF9F5] border-t border-[rgba(142,137,126,0.12)]">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Editorial Title Section */}
        <div className="mx-auto max-w-3xl text-center mb-20">
          <span className="font-sans uppercase tracking-widest font-semibold text-xs text-[#C5A880]">
            Boutique-Kollektion
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0E171B] tracking-tight mt-2">
            Unsere zwei exklusiven Studios
          </h2>
          <p className="mt-4 font-sans text-stone-600 font-light leading-relaxed text-base sm:text-lg">
            Zwei unverwechselbare Refugien in erstklassiger Lage von{" "}
            <strong className="font-semibold text-[#0E171B]">Kaštel Štafilić</strong>. 
            Jedes mit individuellem Charakter, aber dem gleichen Anspruch an Perfektion, Komfort und zeitloses Design.
          </p>
          <p className="mt-3 font-sans text-stone-400 text-xs tracking-wide">
            Obala kralja Tomislava 15, 21217 Kaštel Štafilić, Kroatien
          </p>
        </div>

        {/* ——— SUNSET STUDIO ——— */}
        <div className="mx-auto max-w-6xl mb-24" id="sunset-studio">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Image Area (col-span 7) */}
            <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden border border-[rgba(142,137,126,0.15)] shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-transform duration-500 hover:scale-[1.01]">
              <img 
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80" 
                alt="Sunset Studio Luxury Interior" 
                className="w-full h-full object-cover"
              />
              {/* Premium Floating Badges */}
              <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-[#0E171B] border border-[rgba(142,137,126,0.15)] shadow-sm">
                ★ 4.9 Rating
              </span>
              <span className="absolute top-4 right-4 rounded-full bg-[#0E171B] px-4 py-1.5 text-xs font-semibold text-white uppercase tracking-wider shadow-sm">
                Sunset Studio
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#FAF9F5]/90 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-medium text-stone-700 border border-[rgba(142,137,126,0.12)]">
                🌊 Direkt Meerblick · Privater Balkon
              </span>
            </div>

            {/* Right Column: Spec-Sheet Card (col-span 5) */}
            <div className="lg:col-span-5">
              <Card className="p-8 border-[rgba(142,137,126,0.15)] bg-white">
                <CardHeader className="mb-6">
                  <span className="font-sans uppercase tracking-widest font-semibold text-[10px] text-[#C5A880]">
                    Kategorie Premium · 2 Gäste
                  </span>
                  <CardTitle className="text-3xl mt-1">Sunset Studio</CardTitle>
                  <CardDescription className="text-stone-500 text-xs mt-1">
                    1 Schlafzimmer · 1 Badezimmer · 28 m² Wohnfläche
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="font-sans text-stone-600 font-light text-sm leading-relaxed">
                    Ein romantisches Juwel direkt am Meer. Genießen Sie spektakuläre goldene Stunden auf Ihrem eigenen Balkon mit Blick auf die ruhige Adria. Perfekt für anspruchsvolle Paare.
                  </p>

                  {/* Technical Spec Grid */}
                  <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4 space-y-3">
                    <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#0E171B]">Raumaufteilung</h4>
                    <ul className="text-xs text-stone-600 space-y-2 font-light">
                      <li className="flex justify-between border-b border-[rgba(142,137,126,0.08)] pb-1">
                        <span className="font-normal text-stone-800">Schlafbereich</span>
                        <span>Kingsize-Boxspringbett</span>
                      </li>
                      <li className="flex justify-between border-b border-[rgba(142,137,126,0.08)] pb-1">
                        <span className="font-normal text-stone-800">Wohnbereich</span>
                        <span>Sessel mit Panoramablick</span>
                      </li>
                      <li className="flex justify-between border-b border-[rgba(142,137,126,0.08)] pb-1">
                        <span className="font-normal text-stone-800">Küche</span>
                        <span>Nespresso, Induktion, Kühlschrank</span>
                      </li>
                      <li className="flex justify-between pb-1">
                        <span className="font-normal text-stone-800">Balkon</span>
                        <span>Private Sitzecke mit Adria-Blick</span>
                      </li>
                    </ul>
                  </div>

                  {/* Amenities Badges */}
                  <div className="space-y-2">
                    <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#0E171B]">Ausstattung</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {["WLAN", "Klimaanlage", "Smart-TV 4K", "Regendusche", "Privater Parkplatz"].map((tag) => (
                        <span 
                          key={tag} 
                          className="rounded-full bg-stone-100 text-stone-700 px-3 py-1 text-[10px] font-medium border border-stone-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between pt-6 mt-6 border-t border-[rgba(142,137,126,0.12)]">
                  <div>
                    <span className="font-serif text-3xl font-normal text-[#0E171B]">€120</span>
                    <span className="text-xs text-stone-400 ml-1">/ Nacht</span>
                  </div>
                  <a
                    href="https://buy.stripe.com/eVq8wP9AO7ma98b2tG5gc06"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] px-6 py-3 text-xs"
                  >
                    Direkt buchen (Kaution €120)
                  </a>
                </CardFooter>
              </Card>
            </div>

          </div>
        </div>

        {/* ——— MARINA VIEW ——— */}
        <div className="mx-auto max-w-6xl mb-24" id="marina-view">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Spec-Sheet Card (col-span 5, ordered 2 on mobile, 1 on desktop) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <Card className="p-8 border-[rgba(142,137,126,0.15)] bg-white">
                <CardHeader className="mb-6">
                  <span className="font-sans uppercase tracking-widest font-semibold text-[10px] text-[#C5A880]">
                    Kategorie Deluxe · Bis zu 3 Gäste
                  </span>
                  <CardTitle className="text-3xl mt-1">Marina View</CardTitle>
                  <CardDescription className="text-stone-500 text-xs mt-1">
                    1 Schlafzimmer · 1 Badezimmer · 36 m² Wohnfläche
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="font-sans text-stone-600 font-light text-sm leading-relaxed">
                    Großzügiges Apartment mit Blick auf den modernen Yachthafen der Kaštela-Bucht. Hell und luftig dank bodentiefer Glasfronten. Ideal für kleine Familien oder Langzeitaufenthalte.
                  </p>

                  {/* Technical Spec Grid */}
                  <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4 space-y-3">
                    <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#0E171B]">Raumaufteilung</h4>
                    <ul className="text-xs text-stone-600 space-y-2 font-light">
                      <li className="flex justify-between border-b border-[rgba(142,137,126,0.08)] pb-1">
                        <span className="font-normal text-stone-800">Wohnzimmer</span>
                        <span>Großes Schlafsofa & Essbereich</span>
                      </li>
                      <li className="flex justify-between border-b border-[rgba(142,137,126,0.08)] pb-1">
                        <span className="font-normal text-stone-800">Schlafzimmer</span>
                        <span>Queensize-Bett & Arbeitsbereich</span>
                      </li>
                      <li className="flex justify-between border-b border-[rgba(142,137,126,0.08)] pb-1">
                        <span className="font-normal text-stone-800">Küche</span>
                        <span>Geschirrspüler, Backofen, De'Longhi</span>
                      </li>
                      <li className="flex justify-between pb-1">
                        <span className="font-normal text-stone-800">Außenbereich</span>
                        <span>Gartenzugang mit Grillbereich</span>
                      </li>
                    </ul>
                  </div>

                  {/* Amenities Badges */}
                  <div className="space-y-2">
                    <h4 className="font-sans uppercase tracking-wider font-semibold text-[10px] text-[#0E171B]">Ausstattung</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {["WLAN", "Klimaanlage", "Vollausgestattete Küche", "Garten & Grill", "Privater Parkplatz"].map((tag) => (
                        <span 
                          key={tag} 
                          className="rounded-full bg-stone-100 text-stone-700 px-3 py-1 text-[10px] font-medium border border-stone-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between pt-6 mt-6 border-t border-[rgba(142,137,126,0.12)]">
                  <div>
                    <span className="font-serif text-3xl font-normal text-[#0E171B]">€150</span>
                    <span className="text-xs text-stone-400 ml-1">/ Nacht</span>
                  </div>
                  <a
                    href="https://buy.stripe.com/4gMcN59AOeOC4RVd8k5gc07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] px-6 py-3 text-xs"
                  >
                    Direkt buchen (Kaution €150)
                  </a>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column: Image Area (col-span 7, ordered 1 on mobile, 2 on desktop) */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[16/10] rounded-2xl overflow-hidden border border-[rgba(142,137,126,0.15)] shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-transform duration-500 hover:scale-[1.01]">
              <img 
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" 
                alt="Marina View Luxury Interior" 
                className="w-full h-full object-cover"
              />
              {/* Premium Floating Badges */}
              <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-[#0E171B] border border-[rgba(142,137,126,0.15)] shadow-sm">
                ★ 4.8 Rating
              </span>
              <span className="absolute top-4 right-4 rounded-full bg-[#0E171B] px-4 py-1.5 text-xs font-semibold text-white uppercase tracking-wider shadow-sm">
                Marina View
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#FAF9F5]/90 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-medium text-stone-700 border border-[rgba(142,137,126,0.12)]">
                🚤 Marina-Blick · Großer Garten
              </span>
            </div>

          </div>
        </div>

        {/* Location context card - Redesigned */}
        <div className="mx-auto max-w-4xl rounded-2xl border border-[rgba(142,137,126,0.15)] p-10 bg-white shadow-[0_10px_40px_rgba(14,23,27,0.01)] text-center">
          <span className="font-sans uppercase tracking-widest font-semibold text-[10px] text-[#C5A880]">
            Die Lage im Überblick
          </span>
          <h3 className="font-serif text-2xl font-normal text-[#0E171B] mt-2 mb-4">
            Beide Unterkünfte an einer erstklassigen Adresse
          </h3>
          <p className="font-sans text-stone-600 font-light leading-relaxed text-sm max-w-2xl mx-auto mb-8">
            <strong className="font-semibold text-[#0E171B]">Obala kralja Tomislava 15</strong>, 21217 Kaštel Štafilić — eine malerische Küstenstadt zwischen den historischen Städten <strong className="font-semibold text-[#0E171B]">Trogir</strong> (UNESCO-Weltkulturerbe, 10 Min.) und <strong className="font-semibold text-[#0E171B]">Split</strong> (20 Min.). Die Anreise ist dank der Nähe zum Flughafen Split (15 Min.) wunderbar unkompliziert.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-sm">
            <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4">
              <p className="font-semibold text-[#0E171B] font-serif">📍 Trogir Altstadt</p>
              <p className="text-stone-500 text-xs mt-1">10 Min. Fahrtzeit</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4">
              <p className="font-semibold text-[#0E171B] font-serif">📍 Split Zentrum</p>
              <p className="text-stone-500 text-xs mt-1">20 Min. Fahrtzeit</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-4">
              <p className="font-semibold text-[#0E171B] font-serif">✈️ Flughafen Split</p>
              <p className="text-stone-500 text-xs mt-1">15 Min. Fahrtzeit</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

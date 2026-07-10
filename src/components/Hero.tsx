import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#FAF9F5] overflow-hidden pt-24 pb-16 md:py-32">
      {/* Editorial Split-Screen Container */}
      <div className="mx-auto max-w-7xl px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* LEFT COLUMN: Narrative & Details (col-span 7 on desktop) */}
        <div className="lg:col-span-7 space-y-8 z-10">
          
          {/* High-End Pulse Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A880]/30 bg-[#C5A880]/5 px-3.5 py-1 text-xs uppercase tracking-wider font-semibold text-[#0E171B] transition-all duration-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5F7568] animate-pulse" />
            Zwei exklusive Studios · Kaštel Štafilić
          </div>

          {/* Editorial H1 Title */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal leading-[1.08] tracking-tight text-[#0E171B]">
            Ein Refugium der <br />
            <span className="italic font-light text-[#C5A880]">Gelassenheit</span>
          </h1>

          {/* Luxury Body Copy */}
          <p className="font-sans text-stone-600 font-light leading-relaxed text-lg sm:text-xl max-w-xl">
            Entdecken Sie exklusiven Rückzugskomfort an der kroatischen Adria. Unsere liebevoll gestalteten Studios 
            <strong className="font-semibold text-[#0E171B]"> Sunset Studio</strong> und 
            <strong className="font-semibold text-[#0E171B]"> Marina View</strong> vereinen mid-century Eleganz mit 
            unberührter Küstenlandschaft.
          </p>

          {/* Premium Button Actions */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="#properties"
              className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out hover:scale-[1.01] active:scale-[0.98] bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] border border-[#0E171B] px-8 py-4 text-base"
            >
              Unterkünfte ansehen
            </Link>
            
            <Link
              href="#about"
              className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out hover:scale-[1.01] active:scale-[0.98] border border-[#8E897E]/30 bg-transparent text-[#0E171B] hover:bg-[#0E171B]/5 hover:border-[#0E171B] px-8 py-4 text-base"
            >
              Mehr erfahren
            </Link>
          </div>

          {/* High-Density Stats Row */}
          <div className="grid grid-cols-3 gap-6 sm:gap-8 border-t border-[rgba(142,137,126,0.12)] pt-8 max-w-lg">
            <div>
              <p className="font-serif text-3xl font-normal text-[#0E171B]">4.9★</p>
              <p className="font-sans uppercase tracking-wider font-semibold text-[10px] text-stone-400 mt-1">Bewertung</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-normal text-[#0E171B]">85%+</p>
              <p className="font-sans uppercase tracking-wider font-semibold text-[10px] text-stone-400 mt-1">Auslastung</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-normal text-[#0E171B]">24/7</p>
              <p className="font-sans uppercase tracking-wider font-semibold text-[10px] text-stone-400 mt-1">Gäste-Support</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Asymmetrical Photo Grid (col-span 5 on desktop) */}
        <div className="lg:col-span-5 relative w-full h-[500px] md:h-[600px] flex items-center justify-center mt-12 lg:mt-0">
          
          {/* Decorative Warm Ambient Glow behind images */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#C5A880]/10 rounded-full blur-3xl z-0" />

          {/* Primary Main Image - Aspect 4:5 Editorial Crop */}
          <div className="absolute top-0 right-4 w-[65%] aspect-[4/5] rounded-2xl overflow-hidden border border-[rgba(142,137,126,0.15)] shadow-[0_8px_30px_rgba(0,0,0,0.02)] z-10 transition-transform duration-500 hover:scale-[1.02]">
            <img 
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80" 
              alt="Adriatic Coast Sunset Croatia" 
              className="w-full h-full object-cover"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E171B]/20 via-transparent to-transparent" />
          </div>

          {/* Secondary Overlapping Image - Inset Boho Minimalist Interior */}
          <div className="absolute bottom-4 left-4 w-[50%] aspect-[4/5] rounded-2xl overflow-hidden border border-[rgba(142,137,126,0.15)] shadow-[0_12px_40px_rgba(0,0,0,0.06)] z-20 transition-transform duration-500 hover:scale-[1.03]">
            <img 
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80" 
              alt="Mediterranean Minimalist Studio Interior" 
              className="w-full h-full object-cover"
            />
            {/* Subtle Gold-Hour Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A880]/10 via-transparent to-transparent" />
          </div>

          {/* Architectural Overlay Label */}
          <div className="absolute bottom-16 right-0 rounded-lg bg-[#0E171B] px-4 py-2.5 shadow-lg z-30 flex items-center gap-3 border border-stone-800 animate-bounce-slow">
            <span className="h-2 w-2 rounded-full bg-[#5F7568]" />
            <span className="font-sans font-medium text-xs tracking-wider uppercase text-stone-200">
              Direkt am Meer
            </span>
          </div>
        </div>
        
      </div>
    </section>
  );
}

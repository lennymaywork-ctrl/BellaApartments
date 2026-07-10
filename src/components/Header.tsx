import Link from "next/link";

const navLinks = [
  { label: "Unterkünfte", href: "#properties" },
  { label: "Gästeführer", href: "#guides" },
  { label: "Über uns", href: "#about" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Kontakt", href: "#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-[#FAF9F5]/80 backdrop-blur-md border-b border-[rgba(142,137,126,0.12)] transition-all duration-300">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Editorial Brand Logo */}
        <Link href="/" className="font-serif text-2xl tracking-tight text-[#0E171B] hover:opacity-90 transition-opacity">
          Bella <span className="italic font-light text-[#C5A880]">Apartments</span>
        </Link>

        {/* Refined Navigation Links with Slide-Underline Animation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-2 text-stone-600 hover:text-[#0E171B] transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-[#C5A880] group-hover:w-full group-hover:left-0 transition-all duration-300 ease-out" />
            </Link>
          ))}
        </nav>

        {/* Action Button & Language Indicator */}
        <div className="flex items-center gap-6">
          {/* Subtle Localized Priority Marker */}
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[rgba(142,137,126,0.15)] bg-stone-100/50 px-2.5 py-1 text-xs uppercase tracking-wider font-semibold text-stone-500">
            <span className="h-2 w-3 bg-black flex flex-col justify-between">
              <span className="h-[33.3%] bg-black w-full"></span>
              <span className="h-[33.3%] bg-red-600 w-full"></span>
              <span className="h-[33.3%] bg-yellow-400 w-full"></span>
            </span>
            DE
          </span>

          <Link
            href="#contact"
            className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out hover:scale-[1.01] active:scale-[0.98] bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] border border-[#0E171B] px-6 py-2.5 text-sm"
          >
            Jetzt buchen
          </Link>
        </div>
      </div>
    </header>
  );
}

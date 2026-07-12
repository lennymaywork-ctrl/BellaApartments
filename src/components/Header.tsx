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
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF9F5]/80 backdrop-blur-md border-b border-[rgba(142,137,126,0.12)]">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-light tracking-tight text-[#0E171B]">
          Bella<span className="text-[#C5A880]">Apartments</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-[#8E897E]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#0E171B] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-[#0E171B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a2a30] transition-all duration-300"
        >
          Kontakt
        </a>
      </div>
    </header>
  );
}
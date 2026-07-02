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
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight text-teal-700">
          Bella<span className="text-amber-500">Apartments</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-stone-600">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-teal-700 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-teal-700 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
        >
          Jetzt buchen
        </a>
      </div>
    </header>
  );
}
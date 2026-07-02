export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="text-2xl font-bold tracking-tight text-white">
              Bella<span className="text-amber-400">Apartments</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-500">
              Premium-Studio-Apartments an der Adriaküste. Moderner Komfort,
              dalmatinischer Charme.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Schnelllinks
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#properties"
                  className="hover:text-white transition-colors"
                >
                  Unterkünfte
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Über uns
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Kontakt
            </h4>
            <div className="space-y-2 text-sm">
              <p>Bella Apartments GmbH</p>
              <p>Am Hegeberg 2</p>
              <p>34317 Habichtswald-Ehlen, Deutschland</p>
              <div className="mt-4 pt-4 border-t border-stone-800">
                <p className="text-stone-400">Standort der Unterkunft:</p>
                <p className="text-stone-500">
                  Njiva Sv. Petra 39
                  <br />
                  21217 Kaštel Štafilić, Kroatien
                </p>
                <p className="mt-1 text-stone-500 text-xs">
                  2 Studio-Apartments
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-800 pt-8 text-center text-sm text-stone-500">
          &copy; {new Date().getFullYear()} Bella Apartments GmbH. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
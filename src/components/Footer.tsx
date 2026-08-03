export default function Footer() {
  return (
    <footer className="bg-[#0E171B] text-[#8E897E] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div>
            <p className="font-serif text-2xl font-light tracking-tight text-white">
              Bella<span className="text-[#C5A880]">Apartments</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#8E897E]/60 font-light">
              Premium Studio-Apartments an der Adriaküste. Moderner Komfort, dalmatinischer Charme.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium uppercase tracking-[0.15em] text-white/60 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                {label:"Unterkünfte",href:"#properties"},
                {label:"Über uns",href:"#about"},
                {label:"Kontakt",href:"#contact"},
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-white transition-colors duration-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium uppercase tracking-[0.15em] text-white/60 mb-4">
              Kontakt
            </h4>
            <div className="space-y-2 text-sm">
              <p>Bella Apartments GbR</p>
              <p>Habichtsteiner Weg 15</p>
              <p>34317 Habichtswald-Ehlen, Deutschland</p>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-[#8E897E]/60">Standort der Unterkünfte:</p>
                <p className="text-white/80">Njiva Sv. Petra 39<br />21217 Kaštel Štafilić, Kroatien</p>
                <p className="mt-1 text-[#8E897E]/60 text-xs">2 Studio-Apartments</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-[#8E897E]/40 font-light">
          © {new Date().getFullYear()} Bella Apartments GbR. Alle Rechte vorbehalten.
          <span className="mx-3">·</span>
          <a href="/impressum" className="hover:text-white/60 transition-colors duration-300">
            Impressum
          </a>
        </div>
      </div>
    </footer>
  );
}
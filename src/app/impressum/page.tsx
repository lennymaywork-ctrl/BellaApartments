import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Impressum — Bella Apartments",
  description: "Impressum und rechtliche Angaben für Bella Apartments.",
};

export default function ImpressumPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FAF9F5]">
        <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-[#C5A880] hover:text-[#a89260] transition-colors mb-8"
          >
            ← Zurück zur Startseite
          </Link>

          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B] mb-8">
            Impressum
          </h1>

          <p className="text-sm text-[#8E897E] mb-12 font-light">
            Angaben gemäß § 5 TMG / § 55 Abs. 2 RStV
          </p>

          <section className="space-y-10 text-[#0E171B] font-light leading-relaxed">
            {/* Anbieter */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Diensteanbieter
              </h2>
              <p className="font-medium">Lennart May</p>
              <p>Habichtsteiner Weg 15</p>
              <p>34317 Habichtswald-Ehlen</p>
              <p className="mt-1">Deutschland</p>
            </div>

            {/* Kontakt */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Kontakt
              </h2>
              <p>
                Telefon:{" "}
                <a href="tel:+4917643406742" className="text-[#C5A880] hover:text-[#a89260] transition-colors">
                  +49 176 43406742
                </a>
              </p>
              <p>
                E-Mail:{" "}
                <a href="mailto:bella-apartments@web.de" className="text-[#C5A880] hover:text-[#a89260] transition-colors">
                  bella-apartments@web.de
                </a>
              </p>
            </div>

            {/* Standort der Unterkünfte */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Standort der Ferienwohnungen
              </h2>
              <p>Njiva Sv. Petra 39</p>
              <p>21217 Kaštel Štafilić</p>
              <p>Kroatien</p>
            </div>

            {/* Umsatzsteuer */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Umsatzsteuer
              </h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
                <br />
                <span className="font-medium">DE359940334</span>
              </p>
              <p className="text-sm text-[#8E897E] mt-3">
                Als Kleinunternehmer im Sinne von § 19 UStG wird keine Umsatzsteuer erhoben.
              </p>
            </div>

            {/* Streitschlichtung */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Streitschlichtung
              </h2>
              <p className="text-sm text-[#8E897E]">
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
                <a
                  href="https://ec.europa.eu/consumers/odr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A880] hover:text-[#a89260] transition-colors"
                >
                  https://ec.europa.eu/consumers/odr/
                </a>
                . Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>

            {/* Haftungsausschluss */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Haftung für Inhalte
              </h2>
              <p className="text-sm text-[#8E897E]">
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
                nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
                Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
                Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
                Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
                Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine
                diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten
                Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen
                werden wir diese Inhalte umgehend entfernen.
              </p>
            </div>

            {/* Haftung für Links */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Haftung für Links
              </h2>
              <p className="text-sm text-[#8E897E]">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
                Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
                übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
                Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
                Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
                Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der
                verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
                zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
                entfernen.
              </p>
            </div>

            {/* Urheberrecht */}
            <div>
              <h2 className="font-serif text-xl font-light text-[#0E171B] mb-4 border-b border-[rgba(142,137,126,0.2)] pb-2">
                Urheberrecht
              </h2>
              <p className="text-sm text-[#8E897E]">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
                unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung
                und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
                schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien
                dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit
                die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
                Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
                gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam
                werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
                Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

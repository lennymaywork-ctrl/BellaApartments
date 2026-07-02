export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Bereit für Ihre Buchung?
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Kontaktieren Sie uns für Anfragen, besondere Wünsche oder um mehr
            über eine Partnerschaft mit Bella Apartments zu erfahren.
          </p>
        </div>

        <form className="mx-auto mt-12 max-w-xl space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-stone-700 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Ihr Name"
                className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-stone-700 mb-2"
              >
                E-Mail
              </label>
              <input
                type="email"
                id="email"
                placeholder="ihre@email.de"
                className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-stone-700 mb-2"
            >
              Nachricht
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Erzählen Sie uns von Ihrer Reise oder Anfrage..."
              className="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-teal-700 px-8 py-3.5 text-base font-semibold text-white hover:bg-teal-800 transition-colors"
          >
            Anfrage senden
          </button>
          <p className="text-xs text-center text-stone-400">
            Wir antworten in der Regel innerhalb von 5 Minuten während der Geschäftszeiten.
          </p>
        </form>
      </div>
    </section>
  );
}
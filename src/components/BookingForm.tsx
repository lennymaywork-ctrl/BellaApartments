"use client";

import { useState, useEffect } from "react";

interface BookingFormProps {
  checkIn: string;
  checkOut: string;
  onBack: () => void;
}

export default function BookingForm({ checkIn, checkOut, onBack }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telefon: "",
    apartment: "Bella Sol",
    guests: "2",
    zahlungsart: "uberweisung",
    nachricht: "",
    agb: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const nights = Math.round(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
  );

  const preise: Record<string, number> = {
    "Bella Sol": 120,
    "Bella Vista": 150,
  };

  const preisProNacht = preise[formData.apartment] || 120;
  const gesamtpreis = preisProNacht * nights;
  const anzhlung = Math.round(gesamtpreis * 0.3);

  const stripeLinks: Record<string, string> = {
    "Bella Sol": "https://buy.stripe.com/eVq8wP9AO7ma98b2tG5gc06",
    "Bella Vista": "https://buy.stripe.com/4gMcN59AOeOC4RVd8k5gc07",
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agb) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">✅</div>
        <h3 className="font-serif text-2xl font-light text-[#0E171B] mb-2">
          Buchungsanfrage gesendet!
        </h3>
        <p className="text-[#8E897E] mb-6">
          Vielen Dank, {formData.name.split(" ")[0]}! Wir haben Ihre Anfrage erhalten und
          melden uns innerhalb von 24 Stunden.
        </p>
        <div className="rounded-xl bg-[#FAF9F5] border border-[rgba(142,137,126,0.12)] p-6 mb-6 max-w-md mx-auto text-left">
          <h4 className="font-medium text-[#0E171B] mb-3">Buchungszusammenfassung</h4>
          <div className="space-y-2 text-sm text-[#8E897E]">
            <p><strong className="text-[#0E171B]">Apartment:</strong> {formData.apartment}</p>
            <p><strong className="text-[#0E171B]">Anreise:</strong> {checkIn}</p>
            <p><strong className="text-[#0E171B]">Abreise:</strong> {checkOut}</p>
            <p><strong className="text-[#0E171B]">Gäste:</strong> {formData.guests}</p>
            <p><strong className="text-[#0E171B]">Gesamtpreis:</strong> €{gesamtpreis}</p>
            <p><strong className="text-[#0E171B]">Anzahlung (30%):</strong> €{anzhlung}</p>
            <p><strong className="text-[#0E171B]">Zahlungsart:</strong> {
              formData.zahlungsart === "uberweisung" ? "Überweisung" :
              formData.zahlungsart === "stripe" ? "Kreditkarte (Stripe)" : "PayPal"
            }</p>
          </div>
        </div>

        {formData.zahlungsart === "stripe" && (
          <a
            href={stripeLinks[formData.apartment]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-[#0E171B] px-8 py-3 text-sm font-medium text-white hover:bg-[#1a2a30] transition-all"
          >
            Jetzt Anzahlung €{anzhlung} zahlen
          </a>
        )}

        <p className="text-xs text-[#8E897E] mt-4">
          Bei Überweisung erhalten Sie unsere Bankdaten per E-Mail.
        </p>

        <button
          onClick={onBack}
          className="mt-6 text-sm text-[#C5A880] hover:text-[#0E171B] transition-colors"
        >
          ← Zurück zur Verfügbarkeit
        </button>
      </div>
    );
  }

  return (
    <div id="booking-form">
      <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-[#FAF9F5] p-6"
        style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
        
        {/* Header with selected dates */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-serif text-xl font-light text-[#0E171B]">
              Buchungsanfrage
            </h3>
            <p className="text-xs text-[#8E897E] mt-1">
              {checkIn} bis {checkOut} · {nights} Nächte
            </p>
          </div>
          <button onClick={onBack} className="text-xs text-[#C5A880] hover:text-[#0E171B] transition-colors">
            Ändern
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Apartment selection */}
          <div>
            <label className="block text-sm font-medium text-[#0E171B] mb-1.5">Apartment</label>
            <select
              name="apartment"
              value={formData.apartment}
              onChange={handleChange}
              className="w-full rounded-xl border border-[rgba(142,137,126,0.2)] bg-white px-4 py-3 text-sm text-[#0E171B] focus:outline-none focus:border-[#C5A880] transition-colors"
            >
              <option value="Bella Sol">Bella Sol — €120/Nacht</option>
              <option value="Bella Vista">Bella Vista — €150/Nacht</option>
            </select>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[#0E171B] mb-1.5">Vollständiger Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Vor- und Nachname"
              className="w-full rounded-xl border border-[rgba(142,137,126,0.2)] bg-white px-4 py-3 text-sm text-[#0E171B] placeholder:text-[#D0CCC3] focus:outline-none focus:border-[#C5A880] transition-colors"
            />
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0E171B] mb-1.5">E-Mail *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="ihre@email.de"
                className="w-full rounded-xl border border-[rgba(142,137,126,0.2)] bg-white px-4 py-3 text-sm text-[#0E171B] placeholder:text-[#D0CCC3] focus:outline-none focus:border-[#C5A880] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0E171B] mb-1.5">Telefon *</label>
              <input
                type="tel"
                name="telefon"
                value={formData.telefon}
                onChange={handleChange}
                required
                placeholder="+49 170 123456"
                className="w-full rounded-xl border border-[rgba(142,137,126,0.2)] bg-white px-4 py-3 text-sm text-[#0E171B] placeholder:text-[#D0CCC3] focus:outline-none focus:border-[#C5A880] transition-colors"
              />
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="block text-sm font-medium text-[#0E171B] mb-1.5">Anzahl der Gäste</label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full rounded-xl border border-[rgba(142,137,126,0.2)] bg-white px-4 py-3 text-sm text-[#0E171B] focus:outline-none focus:border-[#C5A880] transition-colors"
            >
              {[1,2,3,4].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "Gast" : "Gäste"}</option>
              ))}
            </select>
          </div>

          {/* Payment method */}
          <div>
            <label className="block text-sm font-medium text-[#0E171B] mb-1.5">Zahlungsart</label>
            <div className="space-y-2">
              {[
                { value: "uberweisung", label: "Überweisung (Vorkasse)" },
                { value: "stripe", label: "Kreditkarte (Stripe) — sichere Online-Zahlung" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition-all ${
                    formData.zahlungsart === option.value
                      ? "border-[#C5A880] bg-white"
                      : "border-[rgba(142,137,126,0.2)] bg-white/50 hover:bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="zahlungsart"
                    value={option.value}
                    checked={formData.zahlungsart === option.value}
                    onChange={handleChange}
                    className="accent-[#0E171B]"
                  />
                  <span className="text-sm text-[#0E171B]">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-[#0E171B] mb-1.5">Nachricht / Sonderwünsche</label>
            <textarea
              name="nachricht"
              value={formData.nachricht}
              onChange={handleChange}
              rows={3}
              placeholder="Ankunftszeit, Allergien, besondere Anlässe..."
              className="w-full rounded-xl border border-[rgba(142,137,126,0.2)] bg-white px-4 py-3 text-sm text-[#0E171B] placeholder:text-[#D0CCC3] focus:outline-none focus:border-[#C5A880] transition-colors resize-none"
            />
          </div>

          {/* Price summary */}
          <div className="rounded-xl bg-white border border-[rgba(142,137,126,0.12)] p-4">
            <h4 className="font-medium text-[#0E171B] text-sm mb-2">Preisübersicht</h4>
            <div className="space-y-1 text-sm text-[#8E897E]">
              <div className="flex justify-between">
                <span>€{preisProNacht} × {nights} Nächte</span>
                <span className="text-[#0E171B]">€{gesamtpreis}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Anzahlung (30%) bei Buchung</span>
                <span className="text-[#0E171B]">€{anzhlung}</span>
              </div>
              <div className="border-t border-[rgba(142,137,126,0.12)] pt-1 flex justify-between font-medium">
                <span className="text-[#0E171B]">Restzahlung vor Anreise</span>
                <span className="text-[#0E171B]">€{gesamtpreis - anzhlung}</span>
              </div>
            </div>
          </div>

          {/* AGB */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="agb"
              checked={formData.agb}
              onChange={handleChange}
              required
              className="mt-0.5 accent-[#0E171B]"
            />
            <span className="text-xs text-[#8E897E]">
              Ich akzeptiere die{" "}
              <a href="#" className="text-[#C5A880] hover:text-[#0E171B]">Allgemeinen Geschäftsbedingungen</a>{" "}
              und die{" "}
              <a href="#" className="text-[#C5A880] hover:text-[#0E171B]">Datenschutzerklärung</a>. *
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={!formData.agb}
            className="w-full rounded-full bg-[#0E171B] px-8 py-3.5 text-sm font-medium text-white hover:bg-[#1a2a30] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Buchungsanfrage senden
          </button>

          <p className="text-xs text-center text-[#D0CCC3]">
            Mit dem Absenden erklären Sie sich mit der Verarbeitung Ihrer Daten zur Buchungsabwicklung einverstanden.
          </p>
        </form>
      </div>
    </div>
  );
}
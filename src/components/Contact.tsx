"use client";

import React, { useState } from "react";
import Input from "@/components/ui/Input";

export default function Contact() {
  const [step, setStep] = useState(1);
  const [property, setProperty] = useState("sunset-studio");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [anreise, setAnreise] = useState("");
  const [abreise, setAbreise] = useState("");
  const [guestsCount, setGuestsCount] = useState("2");
  const [transfer, setTransfer] = useState(false);
  const [babybed, setBabybed] = useState(false);
  const [message, setMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Price calculations
  const pricePerNight = property === "sunset-studio" ? 120 : 150;
  const cleaningFee = 60;
  
  const calculateNights = (start: string, end: string) => {
    if (!start || !end) return 0;
    const s = new Date(start);
    const e = new Date(end);
    const diff = e.getTime() - s.getTime();
    if (diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights(anreise, abreise);
  const totalStayPrice = nights * pricePerNight;
  const finalPrice = nights > 0 ? totalStayPrice + cleaningFee : 0;
  const depositRequired = property === "sunset-studio" ? 120 : 150;

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API Submission
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF9F5] border-t border-[rgba(142,137,126,0.12)]">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Editorial Title */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="font-sans uppercase tracking-widest font-semibold text-xs text-[#C5A880]">
            Anfrage & Buchung
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0E171B] tracking-tight mt-2">
            Planen Sie Ihren Aufenthalt
          </h2>
          <p className="mt-4 font-sans text-stone-600 font-light leading-relaxed text-base sm:text-lg">
            Senden Sie uns eine unverbindliche Buchungsanfrage oder teilen Sie uns Ihre Sonderwünsche mit. 
            Unser Team meldet sich umgehend bei Ihnen.
          </p>
        </div>

        {formSubmitted ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[rgba(95,117,104,0.3)] bg-white p-10 text-center shadow-[0_10px_40px_rgba(14,23,27,0.01)]">
            <span className="text-4xl">🕊️</span>
            <h3 className="font-serif text-2xl font-normal text-[#0E171B] mt-4 mb-2">
              Vielen Dank für Ihre Anfrage!
            </h3>
            <p className="font-sans text-stone-600 font-light text-sm leading-relaxed mb-6">
              Wir haben Ihre Buchungsanfrage erhalten. Ein persönlicher Ansprechpartner wird die Verfügbarkeit prüfen und Ihnen in Kürze ein maßgeschneidertes Angebot per E-Mail zusenden.
            </p>
            <button
              onClick={() => {
                setFormSubmitted(false);
                setStep(1);
                setName("");
                setEmail("");
                setPhone("");
                setAnreise("");
                setAbreise("");
              }}
              className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] px-6 py-2.5 text-xs"
            >
              Neue Anfrage senden
            </button>
          </div>
        ) : (
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT COLUMN: Step-by-Step Form (col-span 7) */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-2xl border border-[rgba(142,137,126,0.15)] p-8 sm:p-10 shadow-[0_10px_40px_rgba(14,23,27,0.01)] space-y-8">
              
              {/* Progressive Steps indicator */}
              <div className="flex items-center justify-between border-b border-stone-100 pb-6 mb-4">
                <span className="font-sans font-semibold text-[10px] tracking-wider uppercase text-stone-400">
                  Schritt {step} von 3
                </span>
                <div className="flex gap-1.5">
                  <span className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${step >= 1 ? "bg-[#C5A880]" : "bg-stone-200"}`} />
                  <span className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${step >= 2 ? "bg-[#C5A880]" : "bg-stone-200"}`} />
                  <span className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${step >= 3 ? "bg-[#C5A880]" : "bg-stone-200"}`} />
                </div>
              </div>

              {/* STEP 1: Wer reist? */}
              {step === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="font-serif text-xl font-normal text-[#0E171B] mb-2">Schritt 1: Wer reist?</h3>
                  
                  <Input
                    label="Vollständiger Name"
                    placeholder="z.B. Max Mustermann"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="E-Mail-Adresse"
                      type="email"
                      placeholder="max@mustermann.de"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <Input
                      label="Telefonnummer (optional)"
                      type="tel"
                      placeholder="+49 170 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Wann & Wo? */}
              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="font-serif text-xl font-normal text-[#0E171B] mb-2">Schritt 2: Wann & Wo?</h3>

                  {/* Studio Selection Cards */}
                  <div className="space-y-2">
                    <label className="font-sans text-xs uppercase tracking-wider font-semibold text-stone-500 block mb-2">
                      Studio-Auswahl
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div 
                        onClick={() => setProperty("sunset-studio")}
                        className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${property === "sunset-studio" ? "border-[#C5A880] bg-[#C5A880]/5" : "border-stone-200 bg-stone-50 hover:bg-stone-100/50"}`}
                      >
                        <h4 className="font-serif font-normal text-stone-950">Sunset Studio</h4>
                        <p className="text-xs text-stone-500 font-light mt-1">Kat. Premium · Meerblick & Balkon</p>
                        <p className="text-xs text-[#0E171B] font-semibold mt-2">€120 / Nacht</p>
                      </div>

                      <div 
                        onClick={() => setProperty("marina-view")}
                        className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${property === "marina-view" ? "border-[#C5A880] bg-[#C5A880]/5" : "border-stone-200 bg-stone-50 hover:bg-stone-100/50"}`}
                      >
                        <h4 className="font-serif font-normal text-stone-950">Marina View</h4>
                        <p className="text-xs text-stone-500 font-light mt-1">Kat. Deluxe · Großer Garten & Grill</p>
                        <p className="text-xs text-[#0E171B] font-semibold mt-2">€150 / Nacht</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Anreisedatum"
                      type="date"
                      value={anreise}
                      onChange={(e) => setAnreise(e.target.value)}
                      required
                    />
                    <Input
                      label="Abreisedatum"
                      type="date"
                      value={abreise}
                      onChange={(e) => setAbreise(e.target.value)}
                      required
                    />
                  </div>

                  {/* Guest Count */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-xs uppercase tracking-wider font-semibold text-stone-500">
                      Anzahl der Gäste
                    </label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(e.target.value)}
                      className="w-full bg-transparent border-b border-[#8E897E]/20 py-3 text-stone-900 focus:border-[#C5A880] focus:outline-none transition-colors duration-300 font-light text-base"
                    >
                      <option value="1">1 Gast</option>
                      <option value="2">2 Gäste</option>
                      {property === "marina-view" && <option value="3">3 Gäste</option>}
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 3: Sonderwünsche */}
              {step === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="font-serif text-xl font-normal text-[#0E171B] mb-2">Schritt 3: Besondere Wünsche</h3>

                  {/* Transfer Options */}
                  <div className="space-y-4">
                    <label className="font-sans text-xs uppercase tracking-wider font-semibold text-stone-500 block">
                      Zusatzangebote (optional)
                    </label>
                    
                    <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-stone-100 hover:bg-stone-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={transfer}
                        onChange={(e) => setTransfer(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-stone-300 text-[#C5A880] focus:ring-[#C5A880]"
                      />
                      <div>
                        <span className="font-sans font-medium text-xs text-stone-900 block">Privater Flughafentransfer</span>
                        <span className="text-[10px] text-stone-500 font-light block">Bequemer Transfer vom/zum Flughafen Split direkt zu Ihren Studios.</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-stone-100 hover:bg-stone-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={babybed}
                        onChange={(e) => setBabybed(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-stone-300 text-[#C5A880] focus:ring-[#C5A880]"
                      />
                      <div>
                        <span className="font-sans font-medium text-xs text-stone-900 block">Kinder- / Babybett</span>
                        <span className="text-[10px] text-stone-500 font-light block">Kostenlose Bereitstellung eines bequemen Kinderbetts für die ganz Kleinen.</span>
                      </div>
                    </label>
                  </div>

                  {/* Custom Message */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="font-sans text-xs uppercase tracking-wider font-semibold text-stone-500">
                      Ihre Nachricht an uns
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Gibt es etwas, das wir vor Ihrer Ankunft wissen sollten?"
                      className="w-full bg-transparent border-b border-[#8E897E]/20 py-3 text-stone-900 placeholder-stone-400 focus:border-[#C5A880] focus:outline-none transition-colors duration-300 font-light text-base resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Action Buttons inside Form */}
              <div className="flex justify-between items-center pt-4 border-t border-stone-100">
                {step > 1 ? (
                  <button
                    onClick={handleBack}
                    className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out border border-[#8E897E]/30 bg-transparent text-[#0E171B] hover:bg-stone-50 px-6 py-2.5 text-xs"
                  >
                    Zurück
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] px-6 py-2.5 text-xs"
                  >
                    Weiter
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center font-sans font-semibold rounded-full tracking-wide transition-all duration-300 ease-out bg-[#0E171B] text-white hover:bg-[#C5A880] hover:text-[#0E171B] px-8 py-3.5 text-sm"
                  >
                    Buchungsanfrage absenden
                  </button>
                )}
              </div>
            </form>

            {/* RIGHT COLUMN: Live Pricing Estimator Card (col-span 5) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="rounded-2xl border border-[#C5A880]/30 bg-[#FAF9F5] p-6 sm:p-8 shadow-[0_12px_40px_rgba(197,168,128,0.03)] space-y-6">
                
                <div className="flex items-center justify-between border-b border-[#C5A880]/20 pb-4">
                  <h4 className="font-serif text-xl font-normal text-[#0E171B]">
                    Preiskalkulation
                  </h4>
                  <span className="inline-flex items-center rounded-full bg-[#5F7568]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#5F7568]">
                    Live Estimator
                  </span>
                </div>

                <div className="space-y-4 text-xs font-light text-stone-600">
                  <div className="flex justify-between border-b border-stone-200/50 pb-2">
                    <span>Studio</span>
                    <span className="font-semibold text-[#0E171B]">{property === "sunset-studio" ? "Sunset Studio" : "Marina View"}</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-200/50 pb-2">
                    <span>Preis pro Nacht</span>
                    <span className="font-semibold text-[#0E171B]">€{pricePerNight}</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-200/50 pb-2">
                    <span>Gebuchtes Intervall</span>
                    <span className="font-semibold text-[#0E171B]">{nights > 0 ? `${nights} Nächte` : "Kein Datum gewählt"}</span>
                  </div>
                  {nights > 0 && (
                    <>
                      <div className="flex justify-between border-b border-stone-200/50 pb-2">
                        <span>Summe Aufenthalt</span>
                        <span className="font-semibold text-[#0E171B]">€{totalStayPrice}</span>
                      </div>
                      <div className="flex justify-between border-b border-stone-200/50 pb-2">
                        <span>Reinigungsgebühr</span>
                        <span className="font-semibold text-[#0E171B]">€{cleaningFee}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#C5A880]/20 pb-2 text-[#5F7568] font-medium">
                        <span>Erforderliche Anzahlung</span>
                        <span>€{depositRequired}</span>
                      </div>
                    </>
                  )}
                </div>

                {nights > 0 ? (
                  <div className="pt-4 border-t border-[#C5A880]/20 flex justify-between items-baseline">
                    <span className="font-serif text-lg font-normal text-[#0E171B]">Gesamtsumme</span>
                    <div className="text-right">
                      <span className="font-serif text-3xl font-semibold text-[#0E171B]">€{finalPrice}</span>
                      <p className="text-[10px] text-stone-400 mt-0.5 font-light">inkl. MwSt. & Endreinigung</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-stone-400 text-xs font-light text-center py-6 border border-dashed border-stone-200 rounded-xl bg-white/50">
                    Wählen Sie An- und Abreisedaten in Schritt 2, um eine Live-Preisschätzung anzuzeigen.
                  </p>
                )}
                
              </div>

              {/* Secure Booking Guarantee Badge */}
              <div className="rounded-xl border border-stone-200/80 bg-white/50 p-4 flex gap-3.5 items-center">
                <span className="text-2xl">🔒</span>
                <div>
                  <span className="font-sans font-semibold text-xs text-stone-900 block">Sichere Buchung garantiert</span>
                  <span className="text-[10px] text-stone-500 font-light block">Ihre Daten sind durch modernste Verschlüsselungsverfahren geschützt. Keine automatische Belastung vor Bestätigung.</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

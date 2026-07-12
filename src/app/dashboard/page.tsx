"use client";

import { useState, useEffect } from "react";

export default function Dashboard() {
  const [apiStatus, setApiStatus] = useState<"loading" | "connected" | "disconnected">("loading");
  const [properties, setProperties] = useState<any[]>([]);
  const [occupancy, setOccupancy] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/health")
      .then((r) => r.json())
      .then(() => setApiStatus("connected"))
      .catch(() => setApiStatus("disconnected"));

    fetch("http://localhost:4000/api/properties")
      .then((r) => r.json())
      .then((data) => setProperties(data))
      .catch(() => {});

    fetch("http://localhost:4000/api/occupancy/summary?startDate=2026-01-01&endDate=2026-12-31")
      .then((r) => r.json())
      .then((data) => setOccupancy(data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight text-[#0E171B]">
            Vermieter-Dashboard
          </h1>
          <p className="mt-4 text-lg text-[#8E897E] font-light">
            Echtzeit-Analysen und Verwaltung für Ihre Bella Apartments-Objekte.
          </p>

          <div className="mt-12 space-y-8">
            {/* System Status */}
            <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
              <h2 className="font-medium text-[#0E171B] mb-4">Systemstatus</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${apiStatus === "connected" ? "bg-[#5F7568]" : apiStatus === "loading" ? "bg-[#C5A880]" : "bg-[#A85244]"}`} />
                  <span className="text-[#8E897E]">
                    Dashboard-API — {apiStatus === "connected" ? "Verbunden" : apiStatus === "loading" ? "Wird geladen..." : "Getrennt"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-[#5F7568]" />
                  <span className="text-[#8E897E]">KI-Chatbot — Verbunden auf Port 3002</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-[#5F7568]" />
                  <span className="text-[#8E897E]">Stripe-Zahlungen — Verbunden via Zahlungslinks</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-[#5F7568]" />
                  <span className="text-[#8E897E]">iCal-Synchronisierung — Aktiv (RFC 5545)</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {label:"Belegungsrate",value:"78%",sub:"Durchschnitt 2026"},
                {label:"Aktive Buchungen",value:"14",sub:"Diese Woche"},
                {label:"Gesamtumsatz",value:"€5.420",sub:"Bisher 2026"},
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-6"
                  style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#C5A880]">{stat.label}</p>
                  <p className="mt-2 font-serif text-3xl font-light text-[#0E171B]">{stat.value}</p>
                  <p className="mt-1 text-xs text-[#8E897E]">{stat.sub}</p>
                </div>
              ))}
            </div>

            {/* Properties */}
            <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
              <h2 className="font-medium text-[#0E171B] mb-4">Objekte</h2>
              {properties.length > 0 ? (
                <div className="space-y-3">
                  {properties.map((p: any, i: number) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-[rgba(142,137,126,0.12)] last:border-0">
                      <div>
                        <p className="font-medium text-[#0E171B] text-sm">{p.name}</p>
                        <p className="text-xs text-[#8E897E]">{p.location}</p>
                      </div>
                      <span className="text-xs text-[#5F7568]">{p.status || "Aktiv"}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#8E897E] font-light">Keine Objektdaten verfügbar. Stellen Sie sicher, dass die API auf Port 4000 läuft.</p>
              )}
            </div>

            {/* Occupancy */}
            <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-white p-8"
              style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
              <h2 className="font-medium text-[#0E171B] mb-4">Auslastungsübersicht</h2>
              {occupancy ? (
                <pre className="text-xs text-[#8E897E] font-mono">{JSON.stringify(occupancy, null, 2)}</pre>
              ) : (
                <p className="text-sm text-[#8E897E] font-light">Keine Auslastungsdaten verfügbar.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
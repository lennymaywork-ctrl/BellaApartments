"use client";

import { useState, useEffect } from "react";

export default function Dashboard() {
  const [apiStatus, setApiStatus] = useState<"loading" | "connected" | "disconnected">("loading");
  const [properties, setProperties] = useState<any[]>([]);
  const [occupancy, setOccupancy] = useState<any>(null);

  useEffect(() => {
    // Fetch dashboard API status
    fetch("http://localhost:4000/api/health")
      .then((r) => r.json())
      .then((data) => {
        setApiStatus("connected");
      })
      .catch(() => setApiStatus("disconnected"));

    // Fetch properties
    fetch("http://localhost:4000/api/properties")
      .then((r) => r.json())
      .then((data) => setProperties(data))
      .catch(() => {});

    // Fetch occupancy summary
    fetch("http://localhost:4000/api/occupancy/summary?startDate=2026-01-01&endDate=2026-12-31")
      .then((r) => r.json())
      .then((data) => setOccupancy(data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            Vermieter-Dashboard
          </h1>
          <p className="mt-4 text-lg text-stone-600">
            Echtzeit-Analysen und Verwaltung für Ihre Bella Apartments-Objekte.
          </p>

          <div className="mt-12 space-y-8">
            {/* System Status */}
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-stone-900 mb-4">Systemstatus</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${apiStatus === "connected" ? "bg-green-500" : apiStatus === "loading" ? "bg-amber-400" : "bg-red-500"}`} />
                  <span className="text-stone-600">
                    Dashboard-API — {apiStatus === "connected" ? "Verbunden" : apiStatus === "loading" ? "Wird geladen..." : "Getrennt"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-stone-600">KI-Chatbot — Verbunden auf Port 3002</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-stone-600">Stripe-Zahlungen — Verbunden via Zahlungslinks</span>
                </div>
              </div>
            </div>

            {/* Properties Overview */}
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-stone-900 mb-4">Unterkünfte</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-stone-50 p-4">
                  <div>
                    <p className="font-semibold text-stone-900">Sunset Studio</p>
                    <p className="text-sm text-stone-500">€120/Nacht · Bis zu 2 Gäste · Meerblick</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-medium">Aktiv</span>
                    <a href="https://buy.stripe.com/eVq8wP9AO7ma98b2tG5gc06" target="_blank" rel="noopener noreferrer" className="text-xs text-teal-700 hover:underline">Zahlungslink</a>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-stone-50 p-4">
                  <div>
                    <p className="font-semibold text-stone-900">Marina View Apartment</p>
                    <p className="text-sm text-stone-500">€150/Nacht · Bis zu 3 Gäste · Marina-Blick</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-medium">Aktiv</span>
                    <a href="https://buy.stripe.com/4gMcN59AOeOC4RVd8k5gc07" target="_blank" rel="noopener noreferrer" className="text-xs text-teal-700 hover:underline">Zahlungslink</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Occupancy Overview */}
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-stone-900 mb-4">Schnellstatistiken</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-xl bg-teal-50 p-4 text-center">
                  <p className="text-2xl font-bold text-teal-700">{properties.length}</p>
                  <p className="text-xs text-stone-500 mt-1">Unterkünfte</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4 text-center">
                  <p className="text-2xl font-bold text-amber-600">€120</p>
                  <p className="text-xs text-stone-500 mt-1">Min./Nacht</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4 text-center">
                  <p className="text-2xl font-bold text-amber-600">€150</p>
                  <p className="text-xs text-stone-500 mt-1">Max./Nacht</p>
                </div>
                <div className="rounded-xl bg-teal-50 p-4 text-center">
                  <p className="text-2xl font-bold text-teal-700">2</p>
                  <p className="text-xs text-stone-500 mt-1">Gästekapazität</p>
                </div>
              </div>
            </div>

            {/* API Endpoints Reference */}
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-stone-900 mb-4">API-Endpunkte</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-stone-50 p-4">
                  <h3 className="font-semibold text-stone-900 text-sm">Belegung</h3>
                  <ul className="text-xs text-stone-500 mt-2 space-y-1 font-mono">
                    <li>GET /api/occupancy/summary</li>
                    <li>GET /api/occupancy/rate</li>
                    <li>GET /api/occupancy/monthly</li>
                    <li>GET /api/occupancy/upcoming</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-stone-50 p-4">
                  <h3 className="font-semibold text-stone-900 text-sm">Umsatz</h3>
                  <ul className="text-xs text-stone-500 mt-2 space-y-1 font-mono">
                    <li>GET /api/revenue</li>
                    <li>GET /api/revenue/monthly</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-stone-50 p-4">
                  <h3 className="font-semibold text-stone-900 text-sm">Objekte</h3>
                  <ul className="text-xs text-stone-500 mt-2 space-y-1 font-mono">
                    <li>GET /api/properties</li>
                    <li>GET /api/properties/:id</li>
                    <li>PUT /api/properties/:id/pricing</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-stone-50 p-4">
                  <h3 className="font-semibold text-stone-900 text-sm">iCal-Sync</h3>
                  <ul className="text-xs text-stone-500 mt-2 space-y-1 font-mono">
                    <li>GET /api/properties/:id/ical</li>
                    <li>POST /api/properties/:id/ical/sync</li>
                    <li>DELETE /api/properties/:id/ical/blocks</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import BookingForm from "./BookingForm";

interface AvailabilityData {
  busyDates: string[];
  lastSync: string;
}

export default function AvailabilityCalendar() {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [busyDates, setBusyDates] = useState<Set<string>>(new Set());
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/availability?year=${currentYear}&month=${currentMonth + 1}`)
      .then((res) => res.json())
      .then((data: AvailabilityData) => {
        setBusyDates(new Set(data.busyDates));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [currentYear, currentMonth]);

  const isBusy = useCallback(
    (dateStr: string) => busyDates.has(dateStr),
    [busyDates]
  );

  const isInPast = useCallback((dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(dateStr) < today;
  }, []);

  const isInRange = useCallback(
    (dateStr: string) => {
      if (!checkIn || !checkOut) return false;
      return dateStr > checkIn && dateStr < checkOut;
    },
    [checkIn, checkOut]
  );

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const monthNames = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember",
  ];

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const handleDateClick = (dateStr: string) => {
    if (isBusy(dateStr) || isInPast(dateStr)) return;

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(dateStr);
      setCheckOut("");
    } else if (dateStr > checkIn) {
      setCheckOut(dateStr);
    } else {
      setCheckIn(dateStr);
      setCheckOut("");
    }
  };

  const getStatusLabel = () => {
    if (!checkIn) return "Wählen Sie Ihr Anreisedatum";
    if (checkIn && !checkOut) return "Wählen Sie Ihr Abreisedatum";
    const nights = Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
    );
    return `${checkIn} bis ${checkOut} — ${nights} Nächte`;
  };

  return (
    <div className="rounded-2xl border border-[rgba(142,137,126,0.12)] bg-[#FAF9F5] p-6"
      style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.01), 0 1px 3px rgba(142,137,126,0.06)" }}>
      <h3 className="font-serif text-xl font-light text-[#0E171B] mb-1">
        Verfügbarkeit prüfen
      </h3>
      <p className="text-xs text-[#8E897E] mb-4">
        Wählen Sie An- und Abreisedatum • Belegte Tage sind markiert
      </p>

      {/* Status bar */}
      <div className="rounded-xl bg-white border border-[rgba(142,137,126,0.12)] p-3 mb-4 text-center">
        <p className={`text-sm font-medium ${checkIn ? "text-[#0E171B]" : "text-[#8E897E]"}`}>
          {loading ? "Lade Kalender..." : getStatusLabel()}
        </p>
      </div>

      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="rounded-full w-8 h-8 flex items-center justify-center text-[#8E897E] hover:text-[#0E171B] hover:bg-white transition-all"
        >
          ←
        </button>
        <span className="font-serif text-lg text-[#0E171B]">
          {monthNames[currentMonth]} {currentYear}
        </span>
        <button
          onClick={nextMonth}
          className="rounded-full w-8 h-8 flex items-center justify-center text-[#8E897E] hover:text-[#0E171B] hover:bg-white transition-all"
        >
          →
        </button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((day) => (
          <div key={day} className="text-xs font-medium text-[#8E897E] py-1">
            {day}
          </div>
        ))}

        {/* Empty cells before first day */}
        {Array.from({ length: firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1 }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateStr = formatDate(currentYear, currentMonth, day);
          const busy = isBusy(dateStr);
          const past = isInPast(dateStr);
          const selected = dateStr === checkIn || dateStr === checkOut;
          const inRange = isInRange(dateStr);

          let cellClass = "rounded-lg py-2 text-sm transition-all cursor-pointer";
          if (busy || past) {
            cellClass += " text-[#D0CCC3] cursor-not-allowed bg-white/50";
          } else if (selected) {
            cellClass += " bg-[#0E171B] text-white font-medium";
          } else if (inRange) {
            cellClass += " bg-[#F5F2ED] text-[#0E171B]";
          } else {
            cellClass += " text-[#0E171B] hover:bg-white hover:shadow-sm";
          }

          return (
            <div
              key={day}
              className={cellClass}
              onClick={() => handleDateClick(dateStr)}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[rgba(142,137,126,0.12)] text-xs text-[#8E897E]">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-[#0E171B] inline-block" />
          Ausgewählt
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-white border border-[rgba(142,137,126,0.2)] inline-block" />
          Verfügbar
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-[#D0CCC3] inline-block" />
          Belegt / Vorbei
        </span>
      </div>

      {/* Booking form when dates selected */}
      {checkIn && checkOut && (
        <div className="mt-6 pt-6 border-t border-[rgba(142,137,126,0.12)]">
          <BookingForm checkIn={checkIn} checkOut={checkOut} onBack={() => { setCheckIn(""); setCheckOut(""); }} />
        </div>
      )}
    </div>
  );
}
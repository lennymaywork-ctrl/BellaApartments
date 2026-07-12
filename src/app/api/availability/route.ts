import { NextResponse } from "next/server";

const ICAL_URL = process.env.ICAL_URL || "https://calendar.google.com/calendar/ical/silvialenny95%40gmail.com/private-4204d2f6e7c9695d0584d09380765cf0/basic.ics";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = parseInt(searchParams.get("year") || String(new Date().getFullYear()));
    const month = parseInt(searchParams.get("month") || String(new Date().getMonth() + 1));

    // Fetch iCal feed
    const response = await fetch(ICAL_URL);
    if (!response.ok) {
      return NextResponse.json({ error: "Fehler beim Abrufen des Kalenders" }, { status: 500 });
    }
    const icalData = await response.text();

    // Parse iCal data manually (lightweight, no external parser needed for basic events)
    const busyDates: string[] = [];
    const lines = icalData.split("\n");
    let currentEvent: { dtstart?: string; dtend?: string; summary?: string } | null = null;

    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed === "BEGIN:VEVENT") {
        currentEvent = {};
      } else if (trimmed === "END:VEVENT" && currentEvent) {
        if (currentEvent.dtstart) {
          // Extract date part (YYYYMMDD or YYYYMMDDTHHMMSSZ)
          const dateMatch = currentEvent.dtstart.match(/(\d{4})(\d{2})(\d{2})/);
          if (dateMatch) {
            busyDates.push(`${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}`);
          }
        }
        currentEvent = null;
      } else if (currentEvent) {
        if (trimmed.startsWith("DTSTART")) {
          currentEvent.dtstart = trimmed.replace(/^DTSTART[^:]*:/, "").trim();
        } else if (trimmed.startsWith("DTEND")) {
          currentEvent.dtend = trimmed.replace(/^DTEND[^:]*:/, "").trim();
        } else if (trimmed.startsWith("SUMMARY")) {
          currentEvent.summary = trimmed.replace(/^SUMMARY[^:]*:/, "").trim();
        }
      }
    }

    // Filter to relevant time range (6 months before to 12 months after)
    const now = new Date();
    const rangeStart = new Date(now.getFullYear(), now.getMonth() - 6, 1);
    const rangeEnd = new Date(now.getFullYear(), now.getMonth() + 12, 0);

    const filteredDates = busyDates.filter((dateStr) => {
      const d = new Date(dateStr);
      return d >= rangeStart && d <= rangeEnd;
    });

    // Remove duplicates
    const uniqueDates = [...new Set(filteredDates)].sort();

    return NextResponse.json({
      busyDates: uniqueDates,
      calendarName: "Bella Apartments",
      lastSync: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Availability fetch error:", error);
    return NextResponse.json({ error: "Interner Serverfehler" }, { status: 500 });
  }
}
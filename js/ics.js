// ics.js — makes calendar files (.ics) for "Remind me".
//
// An .ics file is plain text that every calendar app understands (the format is called
// RFC 5545). The rules that matter for Google Calendar and Apple Calendar:
//   - every line ends with CRLF ("\r\n"), not just "\n"
//   - no line is longer than 75 bytes; longer lines are "folded" onto the next line,
//     which starts with a space
//   - commas, semicolons and backslashes in text are escaped with a backslash
//   - every event has a unique UID and a DTSTAMP (when the file was made, in UTC)

// Escape text so commas and semicolons don't break the file.
function icsText(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

// Fold a line into pieces of at most 75 bytes (emoji and accents take more than 1 byte).
function icsFold(line) {
  const enc = new TextEncoder();
  const out = [];
  let cur = "";
  for (const ch of line) {
    const limit = out.length === 0 ? 75 : 74; // folded lines start with a space, which counts
    if (enc.encode(cur + ch).length > limit) { out.push(cur); cur = ch; }
    else cur += ch;
  }
  out.push(cur);
  return out.join("\r\n ");
}

// "2026-12-25" + "090000" -> "20261225T090000" (no "Z": 9 am in whatever time zone you're in)
const icsLocal = (isoDay, hms) => isoDay.replace(/-/g, "") + "T" + hms;

// The time right now in UTC, e.g. "20261224T153000Z"
function icsStamp(date = new Date()) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

// events: [{ uid, day: "YYYY-MM-DD", title, description }]
// Each becomes 9:00–9:15 am on that day, with a pop-up alert when it starts.
function makeIcs(events, now = new Date()) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Expiry Nudge//Food reminders//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];
  for (const ev of events) {
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + ev.uid + "@expiry-nudge",
      "DTSTAMP:" + icsStamp(now),
      "DTSTART:" + icsLocal(ev.day, "090000"),
      "DTEND:" + icsLocal(ev.day, "091500"),
      "SUMMARY:" + icsText(ev.title),
      "DESCRIPTION:" + icsText(ev.description),
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + icsText(ev.title),
      "TRIGGER:PT0M",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(icsFold).join("\r\n") + "\r\n";
}

// Make the browser download the file.
function downloadIcs(filename, text) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

import { quotes } from "../data/quotes";

const KOLKATA_TZ = "Asia/Kolkata";

/**
 * Returns YYYY-MM-DD in Asia/Kolkata timezone.
 */
export function getKolkataDateKey(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: KOLKATA_TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatKolkataDisplayDate(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: KOLKATA_TZ,
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return date.toDateString();
  }
}

function hashDateKey(key) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Shifts a YYYY-MM-DD calendar key by deltaDays using UTC calendar arithmetic
 * so it is completely independent of the visitor's local timezone.
 */
export function shiftKolkataDateKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const yy = utc.getUTCFullYear();
  const mm = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(utc.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function formatKolkataDisplayDateFromKey(dateKey) {
  const middayIst = new Date(`${dateKey}T12:00:00+05:30`);
  return formatKolkataDisplayDate(middayIst);
}

/**
 * Deterministic daily quote index for a given YYYY-MM-DD key,
 * ensuring it never repeats the previous day's actual quote.
 */
export function getDailyQuoteIndexForKey(dateKey, lookback = 2) {
  if (!quotes.length) return 0;
  let todayIdx = hashDateKey(dateKey) % quotes.length;

  if (quotes.length > 1 && lookback > 0) {
    const prevKey = shiftKolkataDateKey(dateKey, -1);
    const prevIdx = getDailyQuoteIndexForKey(prevKey, lookback - 1);
    if (todayIdx === prevIdx) {
      todayIdx = (todayIdx + 1) % quotes.length;
    }
  }
  return todayIdx;
}

export function getDailyQuoteIndex(date = new Date()) {
  if (!quotes.length) return 0;
  return getDailyQuoteIndexForKey(getKolkataDateKey(date));
}

export function getRecentDailyQuotes(days = 7, referenceDate = new Date()) {
  const todayKey = getKolkataDateKey(referenceDate);
  const seen = new Set();
  const list = [];

  for (let i = 0; i < days; i++) {
    const dateKey = shiftKolkataDateKey(todayKey, -i);
    if (seen.has(dateKey)) continue;
    seen.add(dateKey);

    const idx = getDailyQuoteIndexForKey(dateKey);
    list.push({
      dateKey,
      displayDate: formatKolkataDisplayDateFromKey(dateKey),
      isToday: i === 0,
      quote: quotes[idx],
    });
  }
  return list;
}

/**
 * Returns milliseconds until the next midnight in Asia/Kolkata (UTC+05:30),
 * plus a 2-second buffer to avoid boundary race conditions.
 */
export function getMsUntilNextKolkataMidnight(now = new Date()) {
  const todayKey = getKolkataDateKey(now);
  const nextKey = shiftKolkataDateKey(todayKey, 1);
  const nextMidnightIst = new Date(`${nextKey}T00:00:02+05:30`);
  const diff = nextMidnightIst.getTime() - now.getTime();
  return diff > 1000 ? diff : 60_000;
}

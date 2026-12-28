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
 * Deterministic daily quote index for a given YYYY-MM-DD key,
 * ensuring it does not repeat the previous day's quote.
 */
export function getDailyQuoteIndex(date = new Date()) {
  if (!quotes.length) return 0;
  const todayKey = getKolkataDateKey(date);
  const yesterday = new Date(date.getTime() - 86_400_000);
  const prevKey = getKolkataDateKey(yesterday);

  let todayIdx = hashDateKey(todayKey) % quotes.length;
  const prevIdx = hashDateKey(prevKey) % quotes.length;

  if (quotes.length > 1 && todayIdx === prevIdx) {
    todayIdx = (todayIdx + 1) % quotes.length;
  }
  return todayIdx;
}

export function getRecentDailyQuotes(days = 7) {
  const now = new Date();
  const list = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(now.getTime() - i * 86_400_000);
    const idx = getDailyQuoteIndex(d);
    list.push({
      dateKey: getKolkataDateKey(d),
      displayDate: formatKolkataDisplayDate(d),
      isToday: i === 0,
      quote: quotes[idx],
    });
  }
  return list;
}

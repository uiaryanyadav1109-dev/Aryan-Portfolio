/**
 * LeetCode Stats & Submission Calendar Service
 * Fetches real public profile statistics and submissionCalendar for @aryanyadav_11
 * with 1-hour localStorage caching and honest error handling (zero fabricated stats).
 */

const LEETCODE_USERNAME = "aryanyadav_11";
const CACHE_KEY = `lc_stats_v1_${LEETCODE_USERNAME}`;
const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour

const ENDPOINTS = [
  `https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_USERNAME}`,
  `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`,
];

/**
 * Convert submissionCalendar (epoch-seconds -> count) into an ordered
 * 365-day array ending today (UTC), with level 0-4 intensity.
 */
export function normalizeSubmissionCalendar(calendar = {}) {
  const countsByDate = new Map();

  if (calendar && typeof calendar === "object") {
    Object.entries(calendar).forEach(([ts, count]) => {
      const epochSec = Number(ts);
      const n = Number(count);
      if (!Number.isFinite(epochSec) || !Number.isFinite(n) || n < 0) return;
      const iso = new Date(epochSec * 1000).toISOString().slice(0, 10);
      countsByDate.set(iso, (countsByDate.get(iso) || 0) + n);
    });
  }

  const days = [];
  const today = new Date();
  const endUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());

  for (let i = 364; i >= 0; i--) {
    const d = new Date(endUtc - i * 86400000);
    const iso = d.toISOString().slice(0, 10);
    const count = countsByDate.get(iso) || 0;
    let level = 0;
    if (count >= 10) level = 4;
    else if (count >= 6) level = 3;
    else if (count >= 3) level = 2;
    else if (count >= 1) level = 1;

    days.push({ date: iso, count, level });
  }

  return days;
}

/**
 * Compute active days, total submissions in the past year, current streak, and longest streak.
 */
export function computeLeetCodeStreaks(days = []) {
  if (!days.length) {
    return { totalSubmissions: 0, activeDays: 0, currentStreak: 0, longestStreak: 0 };
  }

  let totalSubmissions = 0;
  let activeDays = 0;
  let longest = 0;
  let running = 0;

  for (let i = 0; i < days.length; i++) {
    const c = days[i].count || 0;
    totalSubmissions += c;
    if (c > 0) {
      activeDays += 1;
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  let pointer = days.length - 1;
  if (pointer >= 0 && days[pointer].count === 0) {
    pointer -= 1;
  }

  let currentStreak = 0;
  while (pointer >= 0 && days[pointer].count > 0) {
    currentStreak += 1;
    pointer -= 1;
  }

  return { totalSubmissions, activeDays, currentStreak, longestStreak: longest };
}

export function formatLeetCodeDate(dateStr) {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-").map(Number);
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  return dateObj.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Fetch live LeetCode stats & submission calendar with 1-hour cache.
 * Returns null if all live endpoints fail (never fabricates mock stats).
 */
export async function fetchLeetCodeStats() {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < CACHE_DURATION_MS && parsed.data) {
          return parsed.data;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  for (const url of ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!res.ok) continue;
      const json = await res.json();

      if (
        json &&
        json.status !== "error" &&
        typeof json.totalSolved === "number"
      ) {
        const days = normalizeSubmissionCalendar(json.submissionCalendar || {});
        const streaks = computeLeetCodeStreaks(days);

        const rawLangs = Array.isArray(json.languageProblemCount)
          ? json.languageProblemCount
              .filter(
                (item) =>
                  item &&
                  typeof item.languageName === "string" &&
                  typeof item.problemsSolved === "number" &&
                  item.problemsSolved > 0
              )
              .sort((a, b) => b.problemsSolved - a.problemsSolved)
          : null;

        const result = {
          totalSolved: json.totalSolved,
          totalQuestions: json.totalQuestions ?? null,
          easySolved: json.easySolved ?? 0,
          totalEasy: json.totalEasy ?? null,
          mediumSolved: json.mediumSolved ?? 0,
          totalMedium: json.totalMedium ?? null,
          hardSolved: json.hardSolved ?? 0,
          totalHard: json.totalHard ?? null,
          ranking: typeof json.ranking === "number" && json.ranking > 0 ? json.ranking : null,
          languages: rawLangs && rawLangs.length > 0 ? rawLangs : null,
          days,
          ...streaks,
        };

        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), data: result })
            );
          } catch {
            // Ignore quota errors
          }
        }

        return result;
      }
    } catch (err) {
      console.warn(`LeetCode endpoint warning (${url}):`, err);
    }
  }

  return null;
}

/**
 * GitHub Contributions Service
 * Fetches actual public contribution graph data for Aryan Yadav (@uiaryanyadav1109-dev)
 * Features caching, streak computation, and resilient fallbacks.
 */

const USERNAME = "uiaryanyadav1109-dev";
const CACHE_KEY_PREFIX = "gh_contrib_v1_";
const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour

/**
 * Compute current and longest streaks from an ordered array of daily contributions
 */
export function computeStreaks(contributions = []) {
  if (!contributions.length) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  let longest = 0;
  let currentStreak = 0;
  let running = 0;

  // contributions are chronologically sorted from oldest to newest
  for (let i = 0; i < contributions.length; i++) {
    const day = contributions[i];
    if (day.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Calculate current streak from the end backwards
  let pointer = contributions.length - 1;
  // If today has 0 commits, check if yesterday was part of a streak
  if (pointer >= 0 && contributions[pointer].count === 0) {
    pointer -= 1;
  }

  while (pointer >= 0 && contributions[pointer].count > 0) {
    currentStreak += 1;
    pointer -= 1;
  }

  return { currentStreak, longestStreak: longest };
}

/**
 * Format ISO YYYY-MM-DD string into human-readable date
 */
export function formatContributionDate(dateStr) {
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
 * Fetch GitHub contribution data for a given year ("last" or "2026")
 */
export async function fetchGitHubContributions(year = "last") {
  const cacheKey = `${CACHE_KEY_PREFIX}${USERNAME}_${year}`;

  // 1. Check local cache
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(cacheKey);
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

  // 2. Fetch live data
  try {
    const url = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${year}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const json = await res.json();
      if (json && Array.isArray(json.contributions) && json.contributions.length > 0) {
        const streaks = computeStreaks(json.contributions);
        const total =
          (json.total && (json.total[year] || json.total.lastYear)) ??
          json.contributions.reduce((acc, c) => acc + (c.count || 0), 0);

        const result = {
          contributions: json.contributions,
          total,
          year,
          years: json.total ? Object.keys(json.total) : ["2026"],
          currentStreak: streaks.currentStreak,
          longestStreak: streaks.longestStreak,
        };

        // Save to cache
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(
              cacheKey,
              JSON.stringify({ timestamp: Date.now(), data: result })
            );
          } catch {
            // Ignore quota errors
          }
        }

        return result;
      }
    }
  } catch (err) {
    console.warn("Live GitHub contributions query warning:", err);
  }

  // 3. Fallback: try reading stale cache before returning synthetic structure
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.data) return parsed.data;
      }
    } catch {
      // Ignore
    }
  }

  return null;
}

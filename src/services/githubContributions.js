/**
 * GitHub Contributions & Repositories Service
 * Fetches actual public contribution graph data and repository metadata
 * for Aryan Yadav (@uiaryanyadav1109-dev) with caching and rate-limit handling.
 */

const USERNAME = "uiaryanyadav1109-dev";
const CACHE_KEY_PREFIX = "gh_contrib_v1_";
const REPOS_CACHE_KEY = "gh_featured_repos_v1_" + USERNAME;
const LANGS_CACHE_KEY = "gh_langs_v1_" + USERNAME;
const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 hour
const LANG_CACHE_DURATION_MS = 6 * 60 * 60 * 1000; // 6 hours

function sanitizeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

const FEATURED_REPO_NAMES = [
  "MedicalAI",
  "FocusFlow",
  "NLAMS-1",
  "Aryan-Portfolio",
  "DSA",
];

// Verified snapshot from public GitHub API used only when offline or rate-limited
const VERIFIED_REPO_FALLBACK = [
  {
    name: "MedicalAI",
    description:
      "AI-powered healthcare platform featuring medical chat, patient health records, doctor dashboards, smart triage, and emergency SOS.",
    language: "TypeScript",
    stars: 3,
    updatedAt: "2026-10-14T15:47:18Z",
    homepage: "https://medicalai-1.onrender.com/",
    url: "https://github.com/uiaryanyadav1109-dev/MedicalAI",
  },
  {
    name: "FocusFlow",
    description:
      "Focus timer and distraction-free productivity workspace for structured deep-work sessions and task tracking.",
    language: "JavaScript",
    stars: 0,
    updatedAt: "2026-12-04T00:00:00Z",
    homepage: "https://focusflow-focusly.vercel.app/",
    url: "https://github.com/uiaryanyadav1109-dev/FocusFlow",
  },
  {
    name: "NLAMS-1",
    description: "NLAMS — National Land Acquisition & Management System",
    language: "JavaScript",
    stars: 2,
    updatedAt: "2026-10-01T16:53:18Z",
    homepage: null,
    url: "https://github.com/uiaryanyadav1109-dev/NLAMS-1",
  },
  {
    name: "Aryan-Portfolio",
    description: "Personal developer portfolio built with React and Vite.",
    language: "JavaScript",
    stars: 2,
    updatedAt: "2026-11-02T08:33:10Z",
    homepage: "https://codebyaryan.vercel.app",
    url: "https://github.com/uiaryanyadav1109-dev/Aryan-Portfolio",
  },
  {
    name: "DSA",
    description: "Data Structures & Algorithms implementations in Python.",
    language: "Python",
    stars: 1,
    updatedAt: "2026-10-17T12:38:24Z",
    homepage: null,
    url: "https://github.com/uiaryanyadav1109-dev/DSA",
  },
];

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

  for (let i = 0; i < contributions.length; i++) {
    const day = contributions[i];
    if (day.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  let pointer = contributions.length - 1;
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
 * Format ISO timestamp into concise month/day/year
 */
export function formatRepoUpdatedDate(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Fetch GitHub contribution data for a given year ("last" or "2026")
 */
export async function fetchGitHubContributions(year = "last") {
  const cacheKey = `${CACHE_KEY_PREFIX}${USERNAME}_${year}`;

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

/**
 * Fetch 4 selected public repositories from GitHub REST API with caching & fallback
 */
export async function fetchFeaturedRepositories() {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(REPOS_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < CACHE_DURATION_MS && Array.isArray(parsed.data)) {
          return parsed.data;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=30`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const repos = await res.json();
      if (Array.isArray(repos)) {
        const byName = new Map(repos.map((r) => [r.name, r]));
        const selected = FEATURED_REPO_NAMES.map((name) => {
          const live = byName.get(name);
          const fallback = VERIFIED_REPO_FALLBACK.find((f) => f.name === name);
          if (!live) return fallback;
          const cleanDesc = live.description
            ? live.description.replace(/\*\*/g, "").trim()
            : fallback?.description || null;
          return {
            name: live.name,
            description: cleanDesc,
            language: live.language || fallback?.language || null,
            stars: typeof live.stargazers_count === "number" ? live.stargazers_count : 0,
            updatedAt: live.updated_at,
            homepage: sanitizeHttpUrl(live.homepage),
            url: sanitizeHttpUrl(live.html_url) || fallback?.url || `https://github.com/${USERNAME}`,
          };
        }).filter(Boolean);

        if (selected.length > 0) {
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem(
                REPOS_CACHE_KEY,
                JSON.stringify({ timestamp: Date.now(), data: selected })
              );
            } catch {
              // Ignore quota errors
            }
          }
          return selected;
        }
      }
    }
  } catch (err) {
    console.warn("Live GitHub repositories query warning:", err);
  }

  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(REPOS_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed.data)) return parsed.data;
      }
    } catch {
      // Ignore
    }
  }

  return VERIFIED_REPO_FALLBACK;
}

/**
 * Fetch and aggregate actual language byte usage across owned, non-fork,
 * non-archived public repositories for @uiaryanyadav1109-dev.
 */
export async function fetchGitHubLanguageStats() {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem(LANGS_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (
          Date.now() - parsed.timestamp < LANG_CACHE_DURATION_MS &&
          parsed.data
        ) {
          return { ...parsed.data, source: "cached" };
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 9000);
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?type=owner&sort=updated&per_page=100`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (res.status === 403 || res.status === 429) {
      return { status: "rate-limited", languages: [], repoCount: 0 };
    }
    if (!res.ok) {
      return { status: "error", languages: [], repoCount: 0 };
    }

    const rawRepos = await res.json();
    if (!Array.isArray(rawRepos)) {
      return { status: "error", languages: [], repoCount: 0 };
    }

    // Exclude forked and archived repositories and deduplicate by repo ID
    const seenIds = new Set();
    const eligibleRepos = rawRepos.filter((r) => {
      if (!r || r.fork || r.archived || seenIds.has(r.id)) return false;
      seenIds.add(r.id);
      return true;
    });

    if (eligibleRepos.length === 0) {
      return { status: "empty", languages: [], repoCount: 0 };
    }

    const byteTotals = new Map();
    const slice = eligibleRepos.slice(0, 20);
    let rateLimited = false;

    const langResponses = await Promise.allSettled(
      slice.map(async (repo) => {
        if (!repo.languages_url) return null;
        const langRes = await fetch(repo.languages_url);
        if (langRes.status === 403 || langRes.status === 429) {
          rateLimited = true;
          return null;
        }
        if (!langRes.ok) return null;
        return langRes.json();
      })
    );

    langResponses.forEach((outcome) => {
      if (outcome.status === "fulfilled" && outcome.value && typeof outcome.value === "object") {
        Object.entries(outcome.value).forEach(([lang, bytes]) => {
          const n = Number(bytes);
          if (Number.isFinite(n) && n > 0) {
            byteTotals.set(lang, (byteTotals.get(lang) || 0) + n);
          }
        });
      }
    });

    const totalBytes = Array.from(byteTotals.values()).reduce((a, b) => a + b, 0);

    if (totalBytes === 0) {
      if (rateLimited) {
        return { status: "rate-limited", languages: [], repoCount: eligibleRepos.length };
      }
      return { status: "empty", languages: [], repoCount: eligibleRepos.length };
    }

    const languages = Array.from(byteTotals.entries())
      .map(([name, bytes]) => ({
        name,
        bytes,
        percentage: Number(((bytes / totalBytes) * 100).toFixed(1)),
      }))
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 6);

    const result = {
      status: "ok",
      source: "live",
      languages,
      repoCount: slice.length,
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(
          LANGS_CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), data: result })
        );
      } catch {
        // Ignore quota errors
      }
    }

    return result;
  } catch (err) {
    console.warn("GitHub language stats query warning:", err);
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem(LANGS_CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed.data) return { ...parsed.data, source: "cached" };
        }
      } catch {
        // Ignore
      }
    }
    return { status: "error", languages: [], repoCount: 0 };
  }
}

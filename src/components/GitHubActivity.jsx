import { useState, useEffect, useMemo, useRef } from "react";
import { ArrowUpRight, ExternalLink, RefreshCw, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SplitRevealText from "./SplitRevealText";
import {
  fetchFeaturedRepositories,
  fetchGitHubContributions,
  fetchGitHubLanguageStats,
  formatContributionDate,
  formatRepoUpdatedDate,
} from "../services/githubContributions";

const USERNAME = "uiaryanyadav1109-dev";
const PROFILE_URL = `https://github.com/${USERNAME}`;

const LANG_COLORS = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Jupyter: "#DA5B0B",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89e051",
};

export default function GitHubActivity() {
  const [data, setData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reposLoading, setReposLoading] = useState(true);
  const [langStats, setLangStats] = useState({ status: "loading", languages: [], repoCount: 0 });
  const [selectedYear, setSelectedYear] = useState("last");
  const [hoveredCell, setHoveredCell] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    async function loadContributions() {
      setLoading(true);
      try {
        const result = await fetchGitHubContributions(selectedYear);
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        console.warn("GitHub activity loading error:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadContributions();
    return () => {
      isMounted = false;
    };
  }, [selectedYear]);

  useEffect(() => {
    let isMounted = true;
    async function loadRepos() {
      setReposLoading(true);
      try {
        const result = await fetchFeaturedRepositories();
        if (isMounted && Array.isArray(result)) {
          setRepos(result);
        }
      } catch (err) {
        console.warn("GitHub repos loading error:", err);
      } finally {
        if (isMounted) setReposLoading(false);
      }
    }
    loadRepos();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function loadLanguages() {
      setLangStats({ status: "loading", languages: [], repoCount: 0 });
      const res = await fetchGitHubLanguageStats();
      if (isMounted) {
        setLangStats(res);
      }
    }
    loadLanguages();
    return () => {
      isMounted = false;
    };
  }, []);

  // Transform daily array into 52/53 columns of 7 days (Sunday - Saturday)
  const { weeks, monthLabels, totalCount, currentStreak, longestStreak } =
    useMemo(() => {
      const contributions = data?.contributions || [];
      if (!contributions.length) {
        return {
          weeks: [],
          monthLabels: [],
          totalCount: 0,
          currentStreak: 0,
          longestStreak: 0,
        };
      }

      const weekCols = [];
      let currentWeek = [];

      const firstDate = new Date(contributions[0].date + "T00:00:00Z");
      const startDay = firstDate.getUTCDay();
      for (let i = 0; i < startDay; i++) {
        currentWeek.push({ isEmpty: true });
      }

      contributions.forEach((day) => {
        currentWeek.push(day);
        if (currentWeek.length === 7) {
          weekCols.push(currentWeek);
          currentWeek = [];
        }
      });

      if (currentWeek.length > 0) {
        while (currentWeek.length < 7) {
          currentWeek.push({ isEmpty: true });
        }
        weekCols.push(currentWeek);
      }

      const months = [];
      let lastMonth = -1;

      weekCols.forEach((week, wIdx) => {
        const validDay = week.find((d) => !d.isEmpty);
        if (validDay) {
          const d = new Date(validDay.date + "T00:00:00Z");
          const m = d.getUTCMonth();
          if (m !== lastMonth) {
            months.push({
              colIndex: wIdx,
              name: d.toLocaleDateString("en-US", {
                month: "short",
                timeZone: "UTC",
              }),
            });
            lastMonth = m;
          }
        }
      });

      return {
        weeks: weekCols,
        monthLabels: months,
        totalCount: data.total || 0,
        currentStreak: data.currentStreak || 0,
        longestStreak: data.longestStreak || 0,
      };
    }, [data]);

  const handleCellEnter = (day, e) => {
    if (!day || day.isEmpty) return;
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const cellRect = e.currentTarget.getBoundingClientRect();
      setTooltipPos({
        x: cellRect.left - containerRect.left + cellRect.width / 2,
        y: cellRect.top - containerRect.top - 8,
      });
    }
    setHoveredCell(day);
  };

  const handleCellLeave = () => {
    setHoveredCell(null);
  };

  return (
    <section id="github-activity" className="section github-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">08</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">GITHUB ACTIVITY</span>
          </div>

          <div className="github-heading-row">
            <div>
              <h2 className="editorial-title">
                <SplitRevealText text="GitHub Activity." highlight="Activity" />
              </h2>
              <p className="editorial-lead">
                Public contribution history and selected repositories from{" "}
                <code>@{USERNAME}</code>.
              </p>
            </div>

            <div className="github-header-actions">
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline github-profile-btn"
                aria-label="View Aryan Yadav's GitHub Profile"
              >
                <FaGithub size={15} />
                <span>View GitHub Profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* COMPACT CONTRIBUTION CALENDAR */}
        <div className="github-activity-card">
          {/* COMPACT INLINE SUMMARY & YEAR SELECTOR */}
          <div className="github-summary-bar">
            <div className="github-summary-text">
              {loading ? (
                <span>Loading contribution history...</span>
              ) : data ? (
                <>
                  <span>
                    <strong>{totalCount}</strong> contributions{" "}
                    {selectedYear === "last" ? "in the past year" : `in ${selectedYear}`}
                  </span>
                  {longestStreak > 0 && (
                    <>
                      <span aria-hidden="true">•</span>
                      <span>
                        Longest streak: <strong>{longestStreak}d</strong>
                      </span>
                    </>
                  )}
                  {currentStreak > 0 && (
                    <>
                      <span aria-hidden="true">•</span>
                      <span>
                        Current: <strong>{currentStreak}d</strong>
                      </span>
                    </>
                  )}
                </>
              ) : (
                <span>Contribution graph temporarily unavailable</span>
              )}
            </div>

            <div className="github-year-selector">
              <button
                type="button"
                className={`year-tab-btn ${selectedYear === "last" ? "active" : ""}`}
                onClick={() => setSelectedYear("last")}
                aria-pressed={selectedYear === "last"}
              >
                Past Year
              </button>
              {data?.years
                ?.filter((y) => y !== "lastYear")
                .map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    className={`year-tab-btn ${selectedYear === yr ? "active" : ""}`}
                    onClick={() => setSelectedYear(yr)}
                    aria-pressed={selectedYear === yr}
                  >
                    {yr}
                  </button>
                ))}
            </div>
          </div>

          {/* HEATMAP STAGE */}
          <div className="github-heatmap-stage" ref={containerRef}>
            {loading ? (
              <div className="github-loading-state">
                <RefreshCw size={16} className="spin-icon" />
                <span>Retrieving GitHub contributions...</span>
              </div>
            ) : !data || weeks.length === 0 ? (
              <div className="github-error-state">
                <span>
                  Unable to load live contribution calendar right now.
                </span>
                <a
                  href={PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="error-fallback-link"
                >
                  <span>Inspect activity on GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            ) : (
              <div className="github-heatmap-scroll">
                <svg
                  viewBox="0 0 724 114"
                  className="github-heatmap-matrix"
                  preserveAspectRatio="xMinYMin meet"
                  role="img"
                  aria-label={`GitHub contribution calendar showing ${totalCount} contributions`}
                >
                  {monthLabels.map((m, idx) => (
                    <text
                      key={idx}
                      x={28 + m.colIndex * 13}
                      y={10}
                      className="matrix-text month-label"
                    >
                      {m.name}
                    </text>
                  ))}

                  <text x={0} y={35} className="matrix-text weekday-label">
                    Mon
                  </text>
                  <text x={0} y={61} className="matrix-text weekday-label">
                    Wed
                  </text>
                  <text x={0} y={87} className="matrix-text weekday-label">
                    Fri
                  </text>

                  {weeks.map((week, wIdx) =>
                    week.map((day, dIdx) => {
                      if (day.isEmpty) return null;
                      const level = day.level ?? (day.count > 0 ? 1 : 0);
                      const label = `${day.count || 0} contributions on ${day.date}`;

                      return (
                        <rect
                          key={`${wIdx}-${dIdx}`}
                          x={28 + wIdx * 13}
                          y={16 + dIdx * 13}
                          width={10}
                          height={10}
                          rx={2}
                          ry={2}
                          className={`matrix-cell level-${level}`}
                          tabIndex={0}
                          role="gridcell"
                          aria-label={label}
                          onMouseEnter={(e) => handleCellEnter(day, e)}
                          onMouseLeave={handleCellLeave}
                          onFocus={(e) => handleCellEnter(day, e)}
                          onBlur={handleCellLeave}
                        />
                      );
                    })
                  )}
                </svg>

                {hoveredCell && (
                  <div
                    className="heatmap-hover-tooltip"
                    style={{
                      left: `${tooltipPos.x}px`,
                      top: `${tooltipPos.y}px`,
                    }}
                    role="tooltip"
                  >
                    <strong>
                      {hoveredCell.count === 0 ? "No" : hoveredCell.count}{" "}
                      contribution{hoveredCell.count === 1 ? "" : "s"}
                    </strong>{" "}
                    on {formatContributionDate(hoveredCell.date)}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* CARD FOOTER: LEGEND & HOVER READOUT */}
          {data && weeks.length > 0 && (
            <div className="github-card-footer">
              <div className="footer-status-label">
                {hoveredCell ? (
                  <span>
                    <strong>{hoveredCell.count}</strong> contribution
                    {hoveredCell.count === 1 ? "" : "s"} on{" "}
                    <strong>{formatContributionDate(hoveredCell.date)}</strong>
                  </span>
                ) : (
                  <span>Hover or focus any square for daily count</span>
                )}
              </div>

              <div className="github-legend">
                <span className="legend-label">Less</span>
                <span className="legend-dot level-0" title="0 contributions" />
                <span className="legend-dot level-1" title="1-3 contributions" />
                <span className="legend-dot level-2" title="4-6 contributions" />
                <span className="legend-dot level-3" title="7-9 contributions" />
                <span className="legend-dot level-4" title="10+ contributions" />
                <span className="legend-label">More</span>
              </div>
            </div>
          )}
        </div>

        {/* MOST USED LANGUAGES — GITHUB */}
        <div className="lang-stats-panel">
          <div className="lang-panel-header">
            <div>
              <h3 className="lang-panel-title">Most Used Languages — GitHub</h3>
              <p className="lang-panel-sub">
                Calculated from non-fork, non-archived public repositories on{" "}
                <a
                  href={PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lang-profile-inline-link"
                >
                  @{USERNAME}
                </a>
                {langStats.status === "ok" && langStats.repoCount > 0
                  ? ` (${langStats.repoCount} repositories · ${langStats.source === "cached" ? "cached" : "live"})`
                  : ""}
              </p>
            </div>
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lang-ext-link"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          {langStats.status === "loading" ? (
            <div className="github-loading-state">
              <RefreshCw size={15} className="spin-icon" />
              <span>Calculating repository languages...</span>
            </div>
          ) : langStats.status === "rate-limited" ? (
            <p className="lang-unavailable-note">
              GitHub API rate limit reached temporarily. View live language breakdown directly on{" "}
              <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
                github.com/{USERNAME}
              </a>
              .
            </p>
          ) : langStats.status === "error" || langStats.status === "empty" ? (
            <p className="lang-unavailable-note">
              Language statistics are currently unavailable. Check public repositories on{" "}
              <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
                github.com/{USERNAME}
              </a>
              .
            </p>
          ) : (
            <>
              <div className="lang-stacked-bar" aria-label="GitHub language distribution bar">
                {langStats.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="lang-bar-segment"
                    style={{
                      width: `${Math.max(lang.percentage, 2)}%`,
                      backgroundColor: LANG_COLORS[lang.name] || "var(--accent-lime)",
                    }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>
              <ul className="lang-ranked-list">
                {langStats.languages.map((lang) => (
                  <li key={lang.name} className="lang-ranked-item">
                    <span className="lang-item-left">
                      <span
                        className="repo-lang-dot"
                        style={{
                          backgroundColor: LANG_COLORS[lang.name] || "var(--accent-lime)",
                        }}
                      />
                      <span className="lang-item-name">{lang.name}</span>
                    </span>
                    <span className="lang-item-pct">{lang.percentage}%</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* FEATURED REPOSITORIES */}
        <div className="github-repos-block">
          <div className="github-repos-header">
            <span className="meta-label">FEATURED REPOSITORIES</span>
          </div>

          {reposLoading ? (
            <div className="github-loading-state">
              <RefreshCw size={15} className="spin-icon" />
              <span>Loading repositories...</span>
            </div>
          ) : (
            <div className="github-repos-grid">
              {repos.map((repo) => (
                <article key={repo.name} className="github-repo-card">
                  <div className="repo-card-top">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-name-link"
                    >
                      <FaGithub size={14} />
                      <span>{repo.name}</span>
                      <ArrowUpRight size={13} />
                    </a>

                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="repo-demo-link"
                        title={`Live demo for ${repo.name}`}
                      >
                        <ExternalLink size={12} />
                        <span>Live</span>
                      </a>
                    )}
                  </div>

                  {repo.description && (
                    <p className="repo-desc">{repo.description}</p>
                  )}

                  <div className="repo-meta-row">
                    {repo.language && (
                      <span className="repo-lang">
                        <span
                          className="repo-lang-dot"
                          style={{
                            backgroundColor:
                              LANG_COLORS[repo.language] || "var(--accent-lime)",
                          }}
                        />
                        <span>{repo.language}</span>
                      </span>
                    )}

                    {repo.stars > 0 && (
                      <span className="repo-stat" title={`${repo.stars} stars`}>
                        <Star size={12} />
                        <span>{repo.stars}</span>
                      </span>
                    )}

                    {repo.updatedAt && (
                      <span className="repo-updated">
                        Updated {formatRepoUpdatedDate(repo.updatedAt)}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

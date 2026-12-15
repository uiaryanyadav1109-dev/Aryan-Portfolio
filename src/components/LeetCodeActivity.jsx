import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import SplitRevealText from "./SplitRevealText";
import {
  fetchLeetCodeStats,
  formatLeetCodeDate,
} from "../services/leetcodeStats";

const LEETCODE_USERNAME = "aryanyadav_11";
const LEETCODE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

export default function LeetCodeActivity() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetchLeetCodeStats();
        if (isMounted) {
          setStats(res);
        }
      } catch (err) {
        console.warn("LeetCode activity loading warning:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    const days = stats?.days || [];
    if (!days.length) {
      return { weeks: [], monthLabels: [] };
    }

    const weekCols = [];
    let currentWeek = [];

    const firstDate = new Date(days[0].date + "T00:00:00Z");
    const startDay = firstDate.getUTCDay();
    for (let i = 0; i < startDay; i++) {
      currentWeek.push({ isEmpty: true });
    }

    days.forEach((day) => {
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

    return { weeks: weekCols, monthLabels: months };
  }, [stats]);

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
    <section id="leetcode-activity" className="section github-editorial-section">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">08B</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">LEETCODE ACTIVITY</span>
          </div>

          <div className="github-heading-row">
            <div>
              <h2 className="editorial-title">
                <SplitRevealText text="LeetCode Activity." highlight="Activity" />
              </h2>
              <p className="editorial-lead">
                Live problem-solving statistics and submission calendar from{" "}
                <code>@{LEETCODE_USERNAME}</code>.
              </p>
            </div>

            <div className="github-header-actions">
              <a
                href={LEETCODE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline github-profile-btn"
                aria-label="View Aryan Yadav's LeetCode Profile"
              >
                <SiLeetcode size={15} />
                <span>View LeetCode Profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* LIVE STATS GRID */}
        {!loading && stats && (
          <div className="leetcode-stats-grid">
            <div className="leetcode-stat-card">
              <span className="lc-stat-label">TOTAL SOLVED</span>
              <strong className="lc-stat-value accent-lime">
                {stats.totalSolved}
                {stats.totalQuestions ? (
                  <span className="lc-stat-total"> / {stats.totalQuestions}</span>
                ) : null}
              </strong>
            </div>

            <div className="leetcode-stat-card">
              <span className="lc-stat-label">EASY</span>
              <strong className="lc-stat-value">
                {stats.easySolved}
                {stats.totalEasy ? (
                  <span className="lc-stat-total"> / {stats.totalEasy}</span>
                ) : null}
              </strong>
            </div>

            <div className="leetcode-stat-card">
              <span className="lc-stat-label">MEDIUM</span>
              <strong className="lc-stat-value">
                {stats.mediumSolved}
                {stats.totalMedium ? (
                  <span className="lc-stat-total"> / {stats.totalMedium}</span>
                ) : null}
              </strong>
            </div>

            <div className="leetcode-stat-card">
              <span className="lc-stat-label">HARD</span>
              <strong className="lc-stat-value">
                {stats.hardSolved}
                {stats.totalHard ? (
                  <span className="lc-stat-total"> / {stats.totalHard}</span>
                ) : null}
              </strong>
            </div>

            {stats.ranking && (
              <div className="leetcode-stat-card">
                <span className="lc-stat-label">GLOBAL RANK</span>
                <strong className="lc-stat-value">
                  #{stats.ranking.toLocaleString()}
                </strong>
              </div>
            )}
          </div>
        )}

        {/* LANGUAGES USED — LEETCODE */}
        <div className="lang-stats-panel">
          <div className="lang-panel-header">
            <div>
              <h3 className="lang-panel-title">Languages Used — LeetCode</h3>
              <p className="lang-panel-sub">
                Accepted-submission language data for{" "}
                <a
                  href={LEETCODE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lang-profile-inline-link"
                >
                  @{LEETCODE_USERNAME}
                </a>
              </p>
            </div>
            <a
              href={LEETCODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lang-ext-link"
            >
              <span>LeetCode Profile</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          {loading ? (
            <div className="github-loading-state">
              <RefreshCw size={15} className="spin-icon" />
              <span>Checking LeetCode language data...</span>
            </div>
          ) : stats?.languages && stats.languages.length > 0 ? (
            <ul className="lang-ranked-list">
              {stats.languages.map((lang) => (
                <li key={lang.languageName} className="lang-ranked-item">
                  <span className="lang-item-name">{lang.languageName}</span>
                  <span className="lang-item-pct">{lang.problemsSolved} solved</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lang-unavailable-note">
              Accepted-submission language distribution is not exposed by the public
              LeetCode stats APIs for <code>@{LEETCODE_USERNAME}</code>. Verified
              problem-solving totals and calendar activity are shown above, and
              language details can be viewed on{" "}
              <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer">
                leetcode.com/u/{LEETCODE_USERNAME}
              </a>
              .
            </p>
          )}
        </div>

        {/* SUBMISSION HEATMAP CARD */}
        <div className="github-activity-card">
          <div className="github-summary-bar">
            <div className="github-summary-text">
              {loading ? (
                <span>Loading LeetCode submissions...</span>
              ) : stats ? (
                <>
                  <span>
                    <strong>{stats.totalSubmissions}</strong> submissions in the past year
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Active days: <strong>{stats.activeDays}</strong>
                  </span>
                  {stats.longestStreak > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        Longest streak: <strong>{stats.longestStreak}d</strong>
                      </span>
                    </>
                  )}
                  {stats.currentStreak > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        Current: <strong>{stats.currentStreak}d</strong>
                      </span>
                    </>
                  )}
                </>
              ) : (
                <span>Live LeetCode stats temporarily unavailable</span>
              )}
            </div>
          </div>

          <div className="github-heatmap-stage" ref={containerRef}>
            {loading ? (
              <div className="github-loading-state">
                <RefreshCw size={16} className="spin-icon" />
                <span>Retrieving LeetCode activity...</span>
              </div>
            ) : !stats || weeks.length === 0 ? (
              <div className="github-error-state">
                <span>
                  Unable to load live LeetCode submission calendar right now.
                </span>
                <a
                  href={LEETCODE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="error-fallback-link"
                >
                  <span>View live activity on LeetCode</span>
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
                  aria-label={`LeetCode submission calendar showing ${stats.totalSubmissions} submissions`}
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
                      const level = day.level ?? 0;
                      const label = `${day.count || 0} submissions on ${day.date}`;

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
                      submission{hoveredCell.count === 1 ? "" : "s"}
                    </strong>{" "}
                    on {formatLeetCodeDate(hoveredCell.date)}
                  </div>
                )}
              </div>
            )}
          </div>

          {stats && weeks.length > 0 && (
            <div className="github-card-footer">
              <div className="footer-status-label">
                {hoveredCell ? (
                  <span>
                    <strong>{hoveredCell.count}</strong> submission
                    {hoveredCell.count === 1 ? "" : "s"} on{" "}
                    <strong>{formatLeetCodeDate(hoveredCell.date)}</strong>
                  </span>
                ) : (
                  <span>Hover or focus any square for daily submissions</span>
                )}
              </div>

              <div className="github-legend">
                <span className="legend-label">Less</span>
                <span className="legend-dot level-0" title="0 submissions" />
                <span className="legend-dot level-1" title="1-2 submissions" />
                <span className="legend-dot level-2" title="3-5 submissions" />
                <span className="legend-dot level-3" title="6-9 submissions" />
                <span className="legend-dot level-4" title="10+ submissions" />
                <span className="legend-label">More</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

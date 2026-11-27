import { useState, useEffect, useMemo, useRef } from "react";
import { ArrowUpRight, Flame, Trophy, Calendar, RefreshCw } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  fetchGitHubContributions,
  formatContributionDate,
} from "../services/githubContributions";

const USERNAME = "uiaryanyadav1109-dev";
const PROFILE_URL = `https://github.com/${USERNAME}`;

export default function GitHubActivity() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState("last");
  const [hoveredCell, setHoveredCell] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const result = await fetchGitHubContributions(selectedYear);
        if (isMounted && result) {
          setData(result);
        }
      } catch (err) {
        console.warn("GitHub activity loading error:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [selectedYear]);

  // Transform daily array into 52/53 columns of 7 days (Sunday - Saturday)
  const { weeks, monthLabels, totalCount, currentStreak, longestStreak } =
    useMemo(() => {
      const contributions = data?.contributions || [];
      if (!contributions.length) {
        return {
          weeks: [],
          monthLabels: [],
          totalCount: data?.total || 0,
          currentStreak: data?.currentStreak || 0,
          longestStreak: data?.longestStreak || 0,
        };
      }

      const weekCols = [];
      let currentWeek = [];

      const firstDate = new Date(contributions[0].date + "T00:00:00Z");
      const startDay = firstDate.getUTCDay(); // 0 is Sunday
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

      // Determine month label positions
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
            <span className="mono-num">02</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">GITHUB ACTIVITY</span>
          </div>

          <div className="github-heading-row">
            <div>
              <h2 className="editorial-title">
                Continuous <span className="highlight-text">Commits</span> &amp; Code.
              </h2>
              <p className="editorial-lead">
                Consistent progress, one commit at a time. Live verification of
                public repositories and ongoing development sprints.
              </p>
            </div>

            <div className="github-header-actions">
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-lime github-profile-btn"
                aria-label="View Aryan Yadav's GitHub Profile"
              >
                <FaGithub size={15} />
                <span>View GitHub Profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* COMPACT ACTIVITY CARD */}
        <div className="github-activity-card">
          {/* STATS STRIP */}
          <div className="github-stats-strip">
            <div className="stat-pill">
              <Calendar size={13} className="stat-icon" />
              <div className="stat-meta">
                <span className="stat-value">{totalCount}</span>
                <span className="stat-label">Contributions in Period</span>
              </div>
            </div>

            <div className="stat-pill">
              <Flame size={13} className="stat-icon flame" />
              <div className="stat-meta">
                <span className="stat-value">{currentStreak} Days</span>
                <span className="stat-label">Current Streak</span>
              </div>
            </div>

            <div className="stat-pill">
              <Trophy size={13} className="stat-icon trophy" />
              <div className="stat-meta">
                <span className="stat-value">{longestStreak} Days</span>
                <span className="stat-label">Longest Streak</span>
              </div>
            </div>

            {/* YEAR SELECTOR */}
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
            ) : (
              <div className="github-heatmap-scroll">
                <svg
                  viewBox="0 0 724 114"
                  className="github-heatmap-matrix"
                  preserveAspectRatio="xMinYMin meet"
                  role="img"
                  aria-label={`GitHub contribution calendar showing ${totalCount} contributions`}
                >
                  {/* Month Headers */}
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

                  {/* Weekday Labels (Mon, Wed, Fri) */}
                  <text x={0} y={35} className="matrix-text weekday-label">
                    Mon
                  </text>
                  <text x={0} y={61} className="matrix-text weekday-label">
                    Wed
                  </text>
                  <text x={0} y={87} className="matrix-text weekday-label">
                    Fri
                  </text>

                  {/* All 53 Weeks x 7 Days Rects */}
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

                {/* Floating Tooltip */}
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

          {/* CARD FOOTER: LEGEND & LIVE STATUS */}
          <div className="github-card-footer">
            <div className="footer-status-label">
              {hoveredCell ? (
                <span>
                  <strong>{hoveredCell.count}</strong> contribution
                  {hoveredCell.count === 1 ? "" : "s"} on{" "}
                  <strong>{formatContributionDate(hoveredCell.date)}</strong>
                </span>
              ) : (
                <span>Hover or focus on any date to inspect contribution count</span>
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
        </div>
      </div>
    </section>
  );
}

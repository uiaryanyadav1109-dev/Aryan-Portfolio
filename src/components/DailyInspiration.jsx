import { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  History,
  RotateCcw,
  Share2,
  Shuffle,
} from "lucide-react";
import { QUOTE_CATEGORIES, quotes } from "../data/quotes";
import {
  formatKolkataDisplayDate,
  getDailyQuoteIndex,
  getRecentDailyQuotes,
} from "../utils/dailyQuote";
import SplitRevealText from "./SplitRevealText";

const FAVORITES_KEY = "portfolio_favorite_quotes";

export default function DailyInspiration() {
  const dailyIndex = useMemo(() => getDailyQuoteIndex(new Date()), []);
  const todayDateLabel = useMemo(() => formatKolkataDisplayDate(new Date()), []);
  const recentHistory = useMemo(() => getRecentDailyQuotes(7), []);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [activeId, setActiveId] = useState(() => quotes[dailyIndex]?.id || "");
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const dailyQuote = quotes[dailyIndex];

  const pool = useMemo(() => {
    return quotes.filter((q) => {
      const catMatch = selectedCategory === "All" || q.category === selectedCategory;
      const favMatch = !showSavedOnly || favorites.includes(q.id);
      return catMatch && favMatch;
    });
  }, [selectedCategory, showSavedOnly, favorites]);

  const currentQuote = useMemo(() => {
    const found = pool.find((q) => q.id === activeId);
    if (found) return found;
    return pool[0] || dailyQuote;
  }, [pool, activeId, dailyQuote]);

  const currentPoolIdx = pool.findIndex((q) => q.id === currentQuote?.id);
  const isOfficialDaily = currentQuote?.id === dailyQuote?.id;
  const isFavorite = Boolean(currentQuote && favorites.includes(currentQuote.id));

  const toggleFavorite = () => {
    if (!currentQuote) return;
    setFavorites((prev) => {
      const next = prev.includes(currentQuote.id)
        ? prev.filter((id) => id !== currentQuote.id)
        : [...prev, currentQuote.id];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        /* noop */
      }
      return next;
    });
  };

  const handleStep = (delta) => {
    if (pool.length === 0) return;
    const base = currentPoolIdx >= 0 ? currentPoolIdx : 0;
    const nextIdx = (base + delta + pool.length) % pool.length;
    setActiveId(pool[nextIdx].id);
  };

  const handleRandom = () => {
    if (pool.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * pool.length);
    if (nextIdx === currentPoolIdx) {
      nextIdx = (nextIdx + 1) % pool.length;
    }
    setActiveId(pool[nextIdx].id);
  };

  const handleCopy = async () => {
    if (!currentQuote) return;
    const text = `"${currentQuote.text}" — ${currentQuote.author}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  const handleShare = async () => {
    if (!currentQuote) return;
    const text = `"${currentQuote.text}" — ${currentQuote.author}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Daily Inspiration — Aryan Yadav Portfolio",
          text,
          url: window.location.href,
        });
        return;
      } catch {
        /* user cancelled or fallback */
      }
    }
    await handleCopy();
  };

  return (
    <section
      id="daily-inspiration"
      className="section inspiration-editorial-section"
      aria-labelledby="inspiration-heading"
    >
      <div className="container">
        {/* SECTION HEADER */}
        <div className="editorial-section-header">
          <div className="header-meta-tag">
            <span className="mono-num">09B</span>
            <span className="meta-divider">—</span>
            <span className="meta-label">DAILY INSPIRATION</span>
          </div>

          <h2 id="inspiration-heading" className="editorial-title">
            <SplitRevealText
              text="Daily Inspiration."
              highlight="Inspiration"
            />
          </h2>

          <p className="editorial-lead">
            Verified words from scientists, philosophers, poets, and leaders —
            rotated daily in Asia/Kolkata time.
          </p>
        </div>

        {/* CATEGORY & SAVED FILTERS */}
        <div className="inspiration-filter-bar" role="tablist" aria-label="Filter quotes by category">
          {QUOTE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={!showSavedOnly && selectedCategory === cat}
              onClick={() => {
                setShowSavedOnly(false);
                setSelectedCategory(cat);
              }}
              className={`filter-pill-btn ${
                !showSavedOnly && selectedCategory === cat ? "is-active" : ""
              }`}
            >
              <span>{cat}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowSavedOnly((v) => !v)}
            aria-pressed={showSavedOnly}
            className={`filter-pill-btn ${showSavedOnly ? "is-active" : ""}`}
          >
            <Bookmark size={12} aria-hidden="true" />
            <span>Saved ({favorites.length})</span>
          </button>
        </div>

        {/* MAIN QUOTE CARD */}
        {pool.length === 0 ? (
          <div className="inspiration-card">
            <p className="inspiration-empty-msg">
              No saved quotes yet. Click the bookmark icon on any quote to save it locally.
            </p>
            <button
              type="button"
              className="inspiration-ctrl-btn"
              onClick={() => {
                setShowSavedOnly(false);
                setSelectedCategory("All");
                if (dailyQuote) setActiveId(dailyQuote.id);
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Return to Today&apos;s Quote</span>
            </button>
          </div>
        ) : (
          currentQuote && (
            <article className="inspiration-card" key={currentQuote.id}>
              <div className="inspiration-card-top">
                <div className="inspiration-badges">
                  <span className="inspiration-category-tag">
                    {currentQuote.category}
                  </span>
                  {currentQuote.theme && (
                    <span className="inspiration-theme-tag">
                      {currentQuote.theme}
                    </span>
                  )}
                </div>

                <div className="inspiration-date-meta">
                  {isOfficialDaily ? (
                    <span className="inspiration-daily-pill">
                      Today · {todayDateLabel} (IST)
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="inspiration-return-btn"
                      onClick={() => {
                        setSelectedCategory("All");
                        setShowSavedOnly(false);
                        if (dailyQuote) setActiveId(dailyQuote.id);
                      }}
                    >
                      <RotateCcw size={12} aria-hidden="true" />
                      <span>Today&apos;s Quote</span>
                    </button>
                  )}
                </div>
              </div>

              <blockquote className="inspiration-blockquote">
                <span className="inspiration-quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p className="inspiration-quote-text">{currentQuote.text}</p>
              </blockquote>

              <div className="inspiration-attribution">
                <div>
                  <cite className="inspiration-author">{currentQuote.author}</cite>
                  <div className="inspiration-author-bio">
                    {currentQuote.authorBio}
                    {currentQuote.context ? ` · ${currentQuote.context}` : ""}
                  </div>
                </div>

                {currentQuote.sourceUrl && (
                  <a
                    href={currentQuote.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inspiration-source-link"
                    aria-label={`Source reference for ${currentQuote.author} (opens in new tab)`}
                  >
                    <span>Source</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* INTERACTIVE CONTROLS */}
              <div className="inspiration-controls-row">
                <div className="inspiration-nav-group">
                  <button
                    type="button"
                    className="inspiration-ctrl-btn"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous quote"
                    title="Previous quote"
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="inspiration-ctrl-btn"
                    onClick={() => handleStep(1)}
                    aria-label="Next quote"
                    title="Next quote"
                  >
                    <span>Next</span>
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="inspiration-ctrl-btn"
                    onClick={handleRandom}
                    aria-label="Random quote"
                    title="Random quote"
                  >
                    <Shuffle size={14} aria-hidden="true" />
                    <span>Random</span>
                  </button>
                </div>

                <div className="inspiration-action-group">
                  <button
                    type="button"
                    className={`inspiration-ctrl-btn ${isFavorite ? "is-saved" : ""}`}
                    onClick={toggleFavorite}
                    aria-pressed={isFavorite}
                    aria-label={isFavorite ? "Remove from saved quotes" : "Save quote"}
                    title={isFavorite ? "Saved" : "Save quote"}
                  >
                    <Bookmark
                      size={14}
                      fill={isFavorite ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                    <span>{isFavorite ? "Saved" : "Save"}</span>
                  </button>

                  <button
                    type="button"
                    className="inspiration-ctrl-btn"
                    onClick={handleCopy}
                    aria-label="Copy quote to clipboard"
                    title="Copy quote"
                  >
                    {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>

                  <button
                    type="button"
                    className="inspiration-ctrl-btn"
                    onClick={handleShare}
                    aria-label="Share quote"
                    title="Share quote"
                  >
                    <Share2 size={14} aria-hidden="true" />
                    <span>Share</span>
                  </button>

                  <button
                    type="button"
                    className={`inspiration-ctrl-btn ${showHistory ? "is-saved" : ""}`}
                    onClick={() => setShowHistory((v) => !v)}
                    aria-expanded={showHistory}
                    aria-label="Toggle previously displayed daily quotes"
                  >
                    <History size={14} aria-hidden="true" />
                    <span>Recent Days</span>
                  </button>
                </div>
              </div>

              {/* PREVIOUSLY DISPLAYED DAILY QUOTES */}
              {showHistory && (
                <div className="inspiration-history-drawer">
                  <div className="inspiration-history-title">
                    Previously Featured Daily Quotes (Asia/Kolkata)
                  </div>
                  <ul className="inspiration-history-list">
                    {recentHistory.map((item) => (
                      <li key={item.dateKey}>
                        <button
                          type="button"
                          className="inspiration-history-item"
                          onClick={() => {
                            setSelectedCategory("All");
                            setShowSavedOnly(false);
                            setActiveId(item.quote.id);
                          }}
                        >
                          <span className="history-date">
                            {item.isToday ? "Today" : item.displayDate}
                          </span>
                          <span className="history-quote-preview">
                            &ldquo;{item.quote.text}&rdquo; — {item.quote.author}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          )
        )}
      </div>
    </section>
  );
}

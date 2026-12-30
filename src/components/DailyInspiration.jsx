import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  History,
  Share2,
} from "lucide-react";
import { quotes } from "../data/quotes";
import {
  formatKolkataDisplayDateFromKey,
  getDailyQuoteIndexForKey,
  getKolkataDateKey,
  getMsUntilNextKolkataMidnight,
  getRecentDailyQuotes,
} from "../utils/dailyQuote";
import SplitRevealText from "./SplitRevealText";

const FAVORITES_KEY = "portfolio_favorite_quotes";

export default function DailyInspiration() {
  const [kolkataDateKey, setKolkataDateKey] = useState(() =>
    getKolkataDateKey(new Date())
  );
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [expandedArchiveKey, setExpandedArchiveKey] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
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

  // Automatically rotate at midnight Asia/Kolkata and on tab/window focus
  useEffect(() => {
    const syncDate = () => {
      const latestKey = getKolkataDateKey(new Date());
      setKolkataDateKey((prev) => (prev === latestKey ? prev : latestKey));
    };

    const ms = getMsUntilNextKolkataMidnight(new Date());
    const midnightTimer = setTimeout(syncDate, ms);
    const interval = setInterval(syncDate, 30_000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") syncDate();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", syncDate);

    return () => {
      clearTimeout(midnightTimer);
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", syncDate);
    };
  }, [kolkataDateKey]);

  const dailyIndex = useMemo(
    () => getDailyQuoteIndexForKey(kolkataDateKey),
    [kolkataDateKey]
  );
  const todayDateLabel = useMemo(
    () => formatKolkataDisplayDateFromKey(kolkataDateKey),
    [kolkataDateKey]
  );
  const recentHistory = useMemo(
    () =>
      getRecentDailyQuotes(7, new Date(`${kolkataDateKey}T12:00:00+05:30`)).filter(
        (item) => !item.isToday
      ),
    [kolkataDateKey]
  );

  const dailyQuote = quotes[dailyIndex];
  const savedQuotes = useMemo(
    () => quotes.filter((q) => favorites.includes(q.id)),
    [favorites]
  );

  const isFavorite = Boolean(dailyQuote && favorites.includes(dailyQuote.id));

  const toggleFavorite = (quoteId) => {
    if (!quoteId) return;
    setFavorites((prev) => {
      const next = prev.includes(quoteId)
        ? prev.filter((id) => id !== quoteId)
        : [...prev, quoteId];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        /* noop */
      }
      return next;
    });
  };

  const handleCopy = async (quote) => {
    if (!quote) return;
    const text = `"${quote.text}" — ${quote.author}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(quote.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      /* noop */
    }
  };

  const handleShare = async (quote) => {
    if (!quote) return;
    const text = `"${quote.text}" — ${quote.author}`;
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
    await handleCopy(quote);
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
            One verified quote each day from scientists, philosophers, poets,
            and leaders — updated daily at midnight Asia/Kolkata.
          </p>
        </div>

        {/* TODAY'S SINGLE QUOTE OF THE DAY */}
        {dailyQuote && (
          <article className="inspiration-card" key={kolkataDateKey}>
            <div className="inspiration-card-top">
              <div className="inspiration-badges">
                <span className="inspiration-category-tag">
                  {dailyQuote.category}
                </span>
                {dailyQuote.theme && (
                  <span className="inspiration-theme-tag">
                    {dailyQuote.theme}
                  </span>
                )}
              </div>

              <div className="inspiration-date-meta">
                <span className="inspiration-daily-pill">
                  Today · {todayDateLabel} (IST)
                </span>
              </div>
            </div>

            <blockquote className="inspiration-blockquote">
              <span className="inspiration-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <p className="inspiration-quote-text">{dailyQuote.text}</p>
            </blockquote>

            <div className="inspiration-attribution">
              <div>
                <cite className="inspiration-author">{dailyQuote.author}</cite>
                <div className="inspiration-author-bio">
                  {dailyQuote.authorBio}
                  {dailyQuote.context ? ` · ${dailyQuote.context}` : ""}
                </div>
              </div>

              {dailyQuote.sourceUrl && (
                <a
                  href={dailyQuote.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inspiration-source-link"
                  aria-label={`Source reference for ${dailyQuote.author} (opens in new tab)`}
                >
                  <span>Source</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              )}
            </div>

            {/* DAILY ACTIONS (NO MULTIPLE-QUOTE PREV/NEXT/RANDOM CONTROLS) */}
            <div className="inspiration-controls-row">
              <div className="inspiration-action-group">
                <button
                  type="button"
                  className={`inspiration-ctrl-btn ${isFavorite ? "is-saved" : ""}`}
                  onClick={() => toggleFavorite(dailyQuote.id)}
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
                  onClick={() => handleCopy(dailyQuote)}
                  aria-label="Copy quote to clipboard"
                  title="Copy quote"
                >
                  {copiedId === dailyQuote.id ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copiedId === dailyQuote.id ? "Copied" : "Copy"}</span>
                </button>

                <button
                  type="button"
                  className="inspiration-ctrl-btn"
                  onClick={() => handleShare(dailyQuote)}
                  aria-label="Share quote"
                  title="Share quote"
                >
                  <Share2 size={14} aria-hidden="true" />
                  <span>Share</span>
                </button>
              </div>

              <div className="inspiration-action-group">
                <button
                  type="button"
                  className={`inspiration-ctrl-btn ${showSavedDrawer ? "is-saved" : ""}`}
                  onClick={() => {
                    setShowSavedDrawer((v) => !v);
                    setShowHistory(false);
                  }}
                  aria-expanded={showSavedDrawer}
                  aria-label="Toggle saved quotes"
                >
                  <Bookmark size={14} aria-hidden="true" />
                  <span>Saved ({favorites.length})</span>
                </button>

                <button
                  type="button"
                  className={`inspiration-ctrl-btn ${showHistory ? "is-saved" : ""}`}
                  onClick={() => {
                    setShowHistory((v) => !v);
                    setShowSavedDrawer(false);
                  }}
                  aria-expanded={showHistory}
                  aria-label="Toggle recent days archive"
                >
                  <History size={14} aria-hidden="true" />
                  <span>Recent Days</span>
                </button>
              </div>
            </div>

            {/* SEPARATE SAVED QUOTES DRAWER (READ-ONLY; NEVER ALTERS TODAY'S QUOTE) */}
            {showSavedDrawer && (
              <div className="inspiration-history-drawer">
                <div className="inspiration-history-title">
                  Saved Quotes ({savedQuotes.length})
                </div>
                {savedQuotes.length === 0 ? (
                  <p className="inspiration-empty-msg">
                    No saved quotes yet. Click Save on today&apos;s quote or any archived day.
                  </p>
                ) : (
                  <ul className="inspiration-history-list">
                    {savedQuotes.map((sq) => (
                      <li key={sq.id} className="inspiration-archive-detail">
                        <div className="inspiration-archive-quote">
                          &ldquo;{sq.text}&rdquo; — <strong>{sq.author}</strong>
                        </div>
                        <div className="inspiration-archive-actions">
                          <button
                            type="button"
                            className="inspiration-ctrl-btn"
                            onClick={() => handleCopy(sq)}
                          >
                            {copiedId === sq.id ? <Check size={12} /> : <Copy size={12} />}
                            <span>{copiedId === sq.id ? "Copied" : "Copy"}</span>
                          </button>
                          <button
                            type="button"
                            className="inspiration-ctrl-btn is-saved"
                            onClick={() => toggleFavorite(sq.id)}
                          >
                            <Bookmark size={12} fill="currentColor" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* SEPARATE RECENT DAYS ARCHIVE (NEVER ALTERS TODAY'S QUOTE) */}
            {showHistory && (
              <div className="inspiration-history-drawer">
                <div className="inspiration-history-title">
                  Recent Days Archive (Asia/Kolkata · Past Daily Quotes)
                </div>
                <ul className="inspiration-history-list">
                  {recentHistory.map((item) => {
                    const isOpen = expandedArchiveKey === item.dateKey;
                    const archivedSaved = favorites.includes(item.quote.id);
                    return (
                      <li key={item.dateKey}>
                        <button
                          type="button"
                          className={`inspiration-history-item ${
                            isOpen ? "is-selected" : ""
                          }`}
                          aria-expanded={isOpen}
                          onClick={() =>
                            setExpandedArchiveKey(isOpen ? null : item.dateKey)
                          }
                        >
                          <span className="history-date">
                            {item.displayDate}
                          </span>
                          <span className="history-quote-preview">
                            &ldquo;{item.quote.text}&rdquo; — {item.quote.author}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="inspiration-archive-detail">
                            <div className="inspiration-archive-quote">
                              &ldquo;{item.quote.text}&rdquo;
                            </div>
                            <div className="inspiration-author-bio">
                              <strong>{item.quote.author}</strong> · {item.quote.authorBio}
                            </div>
                            <div className="inspiration-archive-actions">
                              <button
                                type="button"
                                className={`inspiration-ctrl-btn ${
                                  archivedSaved ? "is-saved" : ""
                                }`}
                                onClick={() => toggleFavorite(item.quote.id)}
                              >
                                <Bookmark
                                  size={12}
                                  fill={archivedSaved ? "currentColor" : "none"}
                                />
                                <span>{archivedSaved ? "Saved" : "Save"}</span>
                              </button>
                              <button
                                type="button"
                                className="inspiration-ctrl-btn"
                                onClick={() => handleCopy(item.quote)}
                              >
                                {copiedId === item.quote.id ? (
                                  <Check size={12} />
                                ) : (
                                  <Copy size={12} />
                                )}
                                <span>
                                  {copiedId === item.quote.id ? "Copied" : "Copy"}
                                </span>
                              </button>
                              {item.quote.sourceUrl && (
                                <a
                                  href={item.quote.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inspiration-source-link"
                                >
                                  <span>Source</span>
                                  <ExternalLink size={11} />
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </article>
        )}
      </div>
    </section>
  );
}

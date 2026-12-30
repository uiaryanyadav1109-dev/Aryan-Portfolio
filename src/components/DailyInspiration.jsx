import { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { quotes } from "../data/quotes";
import {
  formatKolkataDisplayDateFromKey,
  getDailyQuoteIndexForKey,
  getKolkataDateKey,
  getMsUntilNextKolkataMidnight,
} from "../utils/dailyQuote";
import SplitRevealText from "./SplitRevealText";

export default function DailyInspiration() {
  const [kolkataDateKey, setKolkataDateKey] = useState(() =>
    getKolkataDateKey(new Date())
  );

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

  const dailyQuote = quotes[dailyIndex];

  if (!dailyQuote) return null;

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
              {(dailyQuote.authorBio || dailyQuote.context) && (
                <div className="inspiration-author-bio">
                  {dailyQuote.authorBio}
                  {dailyQuote.authorBio && dailyQuote.context ? " · " : ""}
                  {dailyQuote.context || ""}
                </div>
              )}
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
        </article>
      </div>
    </section>
  );
}

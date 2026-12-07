import { Fragment } from "react";

/**
 * Accessible word-by-word masked text reveal component.
 * Preserves natural word spacing outside inline-block masks and fails safe
 * to visible if IntersectionObserver or animations are unavailable.
 */
export default function SplitRevealText({
  text,
  highlight = "",
  as: Tag = "span",
  className = "",
}) {
  const words = text.split(" ");
  const highlightTokens = highlight ? highlight.toLowerCase().split(" ") : [];

  return (
    <Tag className={`split-reveal-root ${className}`.trim()}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[.,!?]/g, "");
        const isHighlighted = highlightTokens.includes(clean);

        return (
          <Fragment key={`${word}-${idx}`}>
            <span className="split-word-mask">
              <span
                className={`split-word ${isHighlighted ? "highlight-text" : ""}`.trim()}
                style={{ "--word-idx": idx }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}

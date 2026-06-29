import React from "react";

/**
 * Sentiment / rating tag. tone maps to the brand semantic palette.
 */
export function Badge({ tone = "neutral", children, ...rest }) {
  const tones = {
    bull:    { bg: "var(--green-100)", fg: "var(--green-700)", bd: "var(--green-200)" }, // 利多 / 偏多
    strong:  { bg: "var(--green-100)", fg: "var(--green-700)", bd: "var(--green-200)" },
    neutral: { bg: "#EFEADB",          fg: "var(--ink-600)",   bd: "var(--border-soft)" }, // 中性
    bear:    { bg: "#FBEEEC",          fg: "var(--warn)",      bd: "#E6C5BE" },            // 利空 / 偏空
    gold:    { bg: "var(--gold-100)",  fg: "var(--gold-700)",  bd: "var(--gold-300)" },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "var(--font-sans)",
        fontWeight: "var(--fw-bold)",
        fontSize: 11,
        lineHeight: 1.4,
        color: t.fg,
        background: t.bg,
        border: `1px solid ${t.bd}`,
        borderRadius: "var(--r-pill)",
        padding: "3px 11px",
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

import React from "react";

/**
 * One news row for 庫存新聞快遞 — sentiment tag, source·time, headline, summary.
 */
export function NewsItem({ sentiment = "neutral", source, time, title, summary, last }) {
  const tones = {
    bull:    { bg: "var(--green-100)", fg: "var(--green-700)", label: "利多" },
    neutral: { bg: "#EFEADB",          fg: "var(--ink-600)",   label: "中性" },
    bear:    { bg: "#FBEEEC",          fg: "var(--warn)",      label: "利空" },
  };
  const t = tones[sentiment] || tones.neutral;
  return (
    <div style={{
      padding: "12px 0",
      borderBottom: last ? "none" : "1px solid var(--hairline)",
      fontFamily: "var(--font-sans)",
    }}>
      <div style={{ display: "flex", gap: 7, alignItems: "center", marginBottom: 5 }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: t.fg, background: t.bg, borderRadius: 4, padding: "2px 7px" }}>
          {t.label}
        </span>
        <span style={{ fontSize: 10, color: "var(--ink-300)" }}>{source}{time ? ` · ${time}` : ""}</span>
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, color: "var(--ink-900)", lineHeight: 1.5 }}>{title}</div>
      {summary && (
        <div style={{ fontSize: 12, color: "var(--ink-600)", lineHeight: 1.6, marginTop: 4 }}>{summary}</div>
      )}
    </div>
  );
}

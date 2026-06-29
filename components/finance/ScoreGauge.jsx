import React from "react";

const RATINGS = [
  { min: 80, label: "強勢", fg: "var(--green-700)" },
  { min: 60, label: "偏多", fg: "var(--green-600)" },
  { min: 40, label: "中性", fg: "var(--ink-400)" },
  { min: 20, label: "偏空", fg: "var(--gold-700)" },
  { min: 0,  label: "弱勢", fg: "var(--warn)" },
];

/**
 * 0–100 score gauge with rating label and optional weighted sub-scores.
 */
export function ScoreGauge({ score = 0, subScores, showBars = true }) {
  const r = RATINGS.find((x) => score >= x.min) || RATINGS[RATINGS.length - 1];
  const bars = subScores || [];
  return (
    <div style={{ fontFamily: "var(--font-sans)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ fontFamily: "var(--font-serif)", fontWeight: 900, fontSize: 44, lineHeight: 1, color: r.fg }}>
          {score}
        </div>
        <div>
          <span style={{ display: "inline-block", background: "var(--green-100)", border: "1px solid var(--green-200)", color: r.fg, fontWeight: 700, fontSize: 12, borderRadius: "var(--r-pill)", padding: "3px 11px" }}>
            {r.label}
          </span>
          <div style={{ fontSize: 11, color: "var(--ink-400)", marginTop: 4 }}>/ 100 分</div>
        </div>
      </div>
      {showBars && bars.length > 0 && (
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 7 }}>
          {bars.map((b, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--ink-600)", marginBottom: 2 }}>
                <span>{b.label}</span><span>{b.value}</span>
              </div>
              <div style={{ height: 5, background: "#E7E1D0", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${b.value}%`, height: "100%", background: b.accent || "var(--green-600)" }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React from "react";

/**
 * One holding row for the 自訂庫存 list — symbol, price, P/L (TW colors 漲=紅).
 */
export function PortfolioRow({ name, symbol, price, changePct = 0, shares, plPct }) {
  const up = changePct >= 0;
  const c = up ? "var(--up)" : "var(--down)";
  const plUp = (plPct ?? 0) >= 0;
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 14px", background: "var(--surface-card)",
      borderBottom: "1px solid var(--hairline)", fontFamily: "var(--font-sans)",
    }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 14, color: "var(--ink-900)" }}>{name}</div>
        <div style={{ fontSize: 11, color: "var(--ink-400)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
          {symbol}{shares != null ? ` · ${shares} 股` : ""}
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 18, color: "var(--ink-900)" }}>{price}</div>
        <div style={{ fontSize: 12, color: c, fontWeight: 700 }}>
          {up ? "▲" : "▼"} {Math.abs(changePct).toFixed(2)}%
          {plPct != null && (
            <span style={{ color: plUp ? "var(--up)" : "var(--down)", marginLeft: 8, fontWeight: 500 }}>
              損益 {plUp ? "+" : ""}{plPct.toFixed(1)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

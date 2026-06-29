import React from "react";

declare module "react";

/**
 * A single holding row for the 自訂庫存 list — name, ticker, price, change %, P/L.
 *
 * @startingPoint section="Finance" subtitle="Portfolio holding row" viewport="360x80"
 */
export interface PortfolioRowProps {
  /** Display name, e.g. 台積電. */
  name: string;
  /** Ticker, e.g. 2330 or AAPL. */
  symbol: string;
  /** Last price (preformatted string or number). */
  price: string | number;
  /** Day change percent; sign drives TW color (漲=紅 跌=綠). */
  changePct?: number;
  /** Held shares (optional). */
  shares?: number;
  /** Unrealized P/L percent (optional). */
  plPct?: number;
}

export function PortfolioRow(props: PortfolioRowProps): JSX.Element;

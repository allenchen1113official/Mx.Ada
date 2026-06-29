import React from "react";

declare module "react";

/**
 * A news row for 庫存新聞快遞 — sentiment tag, source·time, headline, LLM summary.
 *
 * @startingPoint section="Finance" subtitle="News list item" viewport="360x110"
 */
export interface NewsItemProps {
  /** Sentiment, drives the colored tag. Default "neutral". */
  sentiment?: "bull" | "neutral" | "bear";
  /** News source name, e.g. 經濟日報. */
  source: string;
  /** Relative time, e.g. "2h". */
  time?: string;
  /** Headline. */
  title: string;
  /** Optional one-line LLM summary. */
  summary?: string;
  /** Set true on the final row to drop the bottom divider. */
  last?: boolean;
}

export function NewsItem(props: NewsItemProps): JSX.Element;

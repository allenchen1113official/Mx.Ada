import React from "react";

declare module "react";

export interface SubScore {
  label: string;
  value: number;
  /** CSS color for the bar fill. Default evergreen. */
  accent?: string;
}

/**
 * 0–100 score gauge — big serif numeral, auto rating label, weighted sub-score bars.
 *
 * @startingPoint section="Finance" subtitle="Stock score 0–100" viewport="320x220"
 */
export interface ScoreGaugeProps {
  /** Composite score 0–100. */
  score?: number;
  /** Optional weighted dimension bars. */
  subScores?: SubScore[];
  /** Show the sub-score bars. Default true. */
  showBars?: boolean;
}

export function ScoreGauge(props: ScoreGaugeProps): JSX.Element;

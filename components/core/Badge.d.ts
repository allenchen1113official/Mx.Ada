import React from "react";

declare module "react";

/**
 * Sentiment / rating tag — maps to the Mx.ada semantic palette.
 *
 * @startingPoint section="Core" subtitle="Sentiment tag" viewport="300x80"
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Sentiment tone. Default "neutral". */
  tone?: "bull" | "strong" | "neutral" | "bear" | "gold";
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;

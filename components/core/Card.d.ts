import React from "react";

declare module "react";

/**
 * Editorial surface card — paper fill with hairline border; dark/accent variants.
 *
 * @startingPoint section="Core" subtitle="Surface card" viewport="360x200"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface tone. Default "default". */
  tone?: "default" | "sunken" | "ink" | "accent";
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;

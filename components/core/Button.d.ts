import React from "react";

declare module "react";

/**
 * Mx.ada primary button — evergreen pill (primary), outline (secondary), or ghost.
 *
 * @startingPoint section="Core" subtitle="Brand button" viewport="300x80"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default "primary". */
  variant?: "primary" | "secondary" | "ghost";
  /** Size. Default "md". */
  size?: "sm" | "md";
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;

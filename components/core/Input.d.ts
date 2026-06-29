import React from "react";

declare module "react";

/**
 * Text input — paper field with evergreen focus ring, optional label & hint.
 *
 * @startingPoint section="Core" subtitle="Text input" viewport="320x110"
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Field label shown above the input. */
  label?: string;
  /** Helper or error text shown below. */
  hint?: string;
  /** Error state — red border and hint. */
  invalid?: boolean;
}

export function Input(props: InputProps): JSX.Element;

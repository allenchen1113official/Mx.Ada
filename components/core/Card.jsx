import React from "react";

/**
 * Editorial surface card — paper fill, hairline border. tone="ink" for dark panels.
 */
export function Card({ tone = "default", children, style, ...rest }) {
  const tones = {
    default: { background: "var(--surface-card)", border: "1px solid var(--border)", color: "var(--ink-900)" },
    sunken:  { background: "var(--surface-sunken)", border: "1px solid var(--border-soft)", color: "var(--ink-900)" },
    ink:     { background: "var(--green-900)", border: "1px solid var(--green-900)", color: "#F2EFE4" },
    accent:  { background: "var(--green-50)", border: "2px solid var(--green-600)", color: "var(--ink-900)" },
  };
  return (
    <div
      style={{
        borderRadius: "var(--r-md)",
        padding: "var(--sp-5)",
        boxShadow: "var(--shadow-card)",
        ...(tones[tone] || tones.default),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

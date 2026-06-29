import React from "react";

/**
 * Mx.ada primary button. Evergreen pill by default; secondary = outline.
 */
export function Button({ variant = "primary", size = "md", children, ...rest }) {
  const pad = size === "sm" ? "7px 14px" : "9px 18px";
  const fs = size === "sm" ? 12 : 13;
  const base = {
    cursor: "pointer",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--fw-bold)",
    fontSize: fs,
    padding: pad,
    borderRadius: "var(--r-pill)",
    lineHeight: 1,
    transition: "filter .15s ease, background .15s ease",
  };
  const variants = {
    primary: { background: "var(--green-600)", color: "#fff", border: "1px solid var(--green-600)" },
    secondary: { background: "transparent", color: "var(--green-600)", border: "1px solid var(--green-200)" },
    ghost: { background: "transparent", color: "var(--ink-600)", border: "1px solid transparent" },
  };
  return (
    <button
      style={{ ...base, ...(variants[variant] || variants.primary) }}
      onMouseDown={(e) => (e.currentTarget.style.filter = "brightness(.94)")}
      onMouseUp={(e) => (e.currentTarget.style.filter = "none")}
      onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
      {...rest}
    >
      {children}
    </button>
  );
}

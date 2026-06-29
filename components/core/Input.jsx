import React from "react";

/**
 * Mx.ada text input — paper field, evergreen focus ring. Optional leading label.
 */
export function Input({ label, hint, invalid, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: "block", fontFamily: "var(--font-sans)", ...style }}>
      {label && (
        <span style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--ink-700)", marginBottom: 6 }}>
          {label}
        </span>
      )}
      <input
        onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
        onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
        style={{
          width: "100%",
          boxSizing: "border-box",
          fontFamily: "var(--font-sans)",
          fontSize: 14,
          color: "var(--ink-900)",
          background: "var(--surface-card)",
          border: `1px solid ${invalid ? "var(--warn)" : focus ? "var(--green-600)" : "var(--border)"}`,
          borderRadius: "var(--r-sm)",
          padding: "10px 13px",
          outline: "none",
          boxShadow: focus ? "0 0 0 3px rgba(47,125,84,.15)" : "none",
          transition: "border-color .15s ease, box-shadow .15s ease",
        }}
        {...rest}
      />
      {hint && (
        <span style={{ display: "block", fontSize: 11, color: invalid ? "var(--warn)" : "var(--ink-400)", marginTop: 5 }}>
          {hint}
        </span>
      )}
    </label>
  );
}

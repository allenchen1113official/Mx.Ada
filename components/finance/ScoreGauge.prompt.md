The signature Mx.ada stock-rating widget — composite 0–100 with rating and dimension bars.

```jsx
<ScoreGauge score={82} subScores={[
  { label: "基本面", value: 78 },
  { label: "技術面", value: 88 },
  { label: "動能/籌碼", value: 80, accent: "var(--gold-700)" },
  { label: "新聞情緒", value: 85, accent: "var(--gold-700)" },
]} />
```

Rating label is derived automatically (80+ 強勢 … 0–19 弱勢). Set `showBars={false}` for a compact figure-only display. Always pair with the standard disclaimer in the surrounding card.

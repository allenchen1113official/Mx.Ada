# Mx.Ada Design System

The visual system for **Mx.ada** — a LINE-resident personal-finance assistant
serving 台股 + 美股. The aesthetic is *editorial finance*: warm newsprint
grounds, an evergreen brand anchor, antique-gold as the secondary signal, and a
serif/sans/mono type trio that reads like a quietly authoritative market
broadsheet. Restrained, data-first, no AI-slop gradients or emoji-as-decoration.

> Scope note: this design system is a visual style reference only. Any product,
> person, or brand it names is illustrative.

## Source
This system was distilled from the project's own architecture document
(`Mx.ada 架構設計.dc.html`), which established the palette, type, and the Flex-card
visual language. It is a new, self-authored brand (not Dr.T).

## Repo at a glance
- `Mx.ada 架構設計.dc.html` — visual system-architecture document (layers,
  modules, data flows, 0–100 scoring model, LINE conversation mockup, and a
  ready-to-use Claude Code implementation prompt). Best starting point.
- `styles.css` + `tokens/` — design-system entry and tokens.
- `guidelines/` — foundation specimen cards.
- `components/` — `core/` (Button, Badge, Card, Input) and `finance/`
  (ScoreGauge, PortfolioRow, NewsItem).
- `ui_kits/linebot/` — interactive LINE conversation recreation.
- `SKILL.md` — Agent-Skill manifest. `.dc.html`/`.html` open directly in a browser.

---

## CONTENT FUNDAMENTALS
- **Language:** Traditional Chinese (zh-Hant) first, with English/numerals for
  tickers, metrics, and code. Mixed CJK + Latin is normal.
- **Voice:** calm, concise, advisory-but-not-prescriptive. Mx.ada speaks as a
  helpful assistant ("你的庫存…"), never hype.
- **Casing:** UPPERCASE Latin eyebrow labels with wide tracking (e.g. `CHANNEL`,
  `SERVICES`); Chinese headings in serif.
- **Numerals:** prominent, serif, often in brand green/gold; the score "82" is a
  hero element.
- **Emoji:** sparingly and only functional — a single ☀️ on the morning briefing,
  market arrows ▲▼. Never decorative emoji cards.
- **Disclaimer (mandatory):** every quote/score/news message ends with
  「本服務僅供參考，不構成任何投資建議，投資請自行評估風險。」 (or a short variant).

## VISUAL FOUNDATIONS
- **Color:** evergreen `--green-600 #2F7D54` is primary; deep `--green-900` for
  dark panels; antique `--gold-700 #9A742B` secondary. Grounds are warm paper
  `#ECE7DA` / card `#FBF9F3`. **Market semantics follow TW convention: 漲=紅
  (`--up #C2392B`), 跌=綠 (`--down`)** — do not flip these.
- **Type:** Noto Serif TC (display, headings, big numerals, weights 700/900),
  Noto Sans TC (body/UI 300–700), JetBrains Mono (figures, formulas, code).
- **Backgrounds:** flat warm paper. No photographic hero imagery, no gradients
  except none. Dark code/quote panels use near-black green `#1C211B`.
- **Cards:** `--surface-card` fill, 1px `--border #DCD5C2`, radius 8px, soft
  `--shadow-card`. Flex message cards use radius 14px + `--shadow-flex` and a
  colored header band (green = quote, dark green = score, gold = news).
- **Borders & rules:** hairline dividers `#EFEADB` inside cards; 2px ink rules
  frame the masthead/footer.
- **Chips/tags:** pill (`999px`), 1px tinted border + tinted fill, bold 11px.
- **Hover/press:** primary button darkens via `brightness(.94)` on press;
  links/chips lighten fill. No bounces. Reveal animations are short fades +
  8px rise (~0.4s ease).
- **Radii:** 6 (controls) · 8 (cards) · 10 (code) · 14 (Flex) · 999 (pills).
- **Spacing:** 4-based scale (4 → 80). Document column caps at 880px.

## ICONOGRAPHY
- Minimal. The brand mark is a circular evergreen monogram using the glyph **ƛ**
  (lambda — the "ada" nod) in Noto Serif TC. No custom logo SVGs.
- UI affordances reuse a tiny set of functional emoji in the Rich Menu
  (📈 報價 / 📁 庫存 / ⭐ 評分 / 📰 新聞 / ⚙️ 設定) and market arrows ▲▼ — this is
  intentional for LINE-native feel. Outside the LINE chrome, avoid emoji.
- No icon font is bundled. If a richer icon set is needed later, prefer a CDN
  set with a thin stroke (e.g. Lucide) and document the substitution.

---

## INDEX / MANIFEST
- `styles.css` — global entry (`@import` only).
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/core/` — `Button`, `Badge`, `Card`, `Input`.
- `components/finance/` — `ScoreGauge`, `PortfolioRow`, `NewsItem`.
- `ui_kits/linebot/` — interactive Mx.ada LINE conversation recreation.
- `SKILL.md` — Agent-Skill manifest for downloadable use.

## Components
- **Button** — primary / secondary / ghost; sizes sm/md.
- **Badge** — sentiment & rating tones: bull / strong / neutral / bear / gold.
- **Card** — surfaces: default / sunken / ink / accent.
- **Input** — text field with label, hint, focus ring, error state.
- **ScoreGauge** — 0–100 score, auto rating label, weighted sub-score bars.
- **PortfolioRow** — holding row: name, ticker, price, change %, P/L (TW colors).
- **NewsItem** — news row: sentiment tag, source·time, headline, LLM summary.

## CAVEATS
- **Fonts** are loaded from Google Fonts (Noto Serif TC / Noto Sans TC /
  JetBrains Mono). These are the intended brand fonts; no local binaries are
  bundled. Swap to self-hosted files if offline use is required.
- Component specimen cards render **static HTML** representations (the
  design-system bundle namespace wasn't resolvable in this environment); the
  `.jsx`/`.d.ts` files are the real, importable components and starting points.

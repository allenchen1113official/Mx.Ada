# Mx.ada — LINE Bot UI Kit

High-fidelity recreation of the Mx.ada理財機器人 LINE conversation surface.

## Screens
- `index.html` — interactive chat view. Shows the daily 08:00 briefing, a quote
  query (`2330`) returning a **report Flex card**, and tapping **評分** reveals the
  **score Flex card** (0–100 with weighted sub-scores). Includes the Rich Menu
  (報價 / 庫存 / 評分 / 新聞 / 設定) and composer.

## Notes
- Built on the Mx.Ada tokens in `../../styles.css` (evergreen primary, gold
  secondary, paper grounds, TW market colors 漲=紅).
- Every Flex card carries the fixed disclaimer line.
- This is a cosmetic recreation; the LINE chrome (header/composer/rich menu) is a
  simplified stand-in for the real LINE client.

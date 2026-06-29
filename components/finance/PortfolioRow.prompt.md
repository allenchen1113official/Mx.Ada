A holding row for the 自訂庫存 list. Stack rows inside a `Card` to form the list.

```jsx
<PortfolioRow name="台積電" symbol="2330" price="1,085" changePct={1.4} shares={1000} plPct={12.3} />
<PortfolioRow name="Apple" symbol="AAPL" price="228.5" changePct={-0.6} />
```

Sign of `changePct`/`plPct` drives the TW market color (漲=紅, 跌=綠). Omit `shares`/`plPct` for a watchlist-only row.

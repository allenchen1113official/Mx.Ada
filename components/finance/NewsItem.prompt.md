A news row for 庫存新聞快遞. Stack inside a `Card` (gold header) to form the news Flex card.

```jsx
<NewsItem sentiment="bull" source="經濟日報" time="2h"
  title="先進製程訂單強勁，法人上修全年展望" />
<NewsItem sentiment="bear" source="路透" time="8h"
  title="匯率波動恐壓縮下季毛利率" last />
```

Sentiment maps to 利多/中性/利空 colored tags. Pass `last` on the final item to remove the divider. `summary` is the optional LLM one-liner.

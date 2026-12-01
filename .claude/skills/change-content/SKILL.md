---
name: change-content
description: Use when a request changes text, prices of time, hours, FAQs, services, workshops or journal posts.
---
1. Edit the file in `content/`. Interface labels are in `messages/en.json` and `messages/es.json`.
2. Change both languages. If only one is given, translate plainly and say so in your summary.
3. Journal posts come from `data/cms-export.json`. Edit the export, then `content/posts.ts` to match.
4. Do not invent facts such as prices, reviews or guarantees. Stop and ask.

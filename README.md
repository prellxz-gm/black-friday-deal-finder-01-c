# CutList — Black Friday deals ranked by real savings

[![black-friday-deal-finder-01](https://make.fun/badge/bounty/black-friday-deal-finder-01/slug.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/prellxz-gm/black-friday-deal-finder-01-c/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/prellxz-gm/black-friday-deal-finder-01-c/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

[Bounty: Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01)

A fast, static Black Friday deal finder. 35 real deals checked live on 27 Nov 2026
across Amazon, Walmart, Target, Best Buy and Lowe's, ranked best-first by a
transparent Deal Score: depth against the usual 42% Black Friday markdown, plus
dollars saved, plus a deep-cut bonus. Every card prints its score parts, its
verdict, its evidence and its check time.

What is inside:

- A ranked Top 10 on the cover, then a dense grid of all 35 deals.
- Cross-store comparison tables for 3 products, cheapest row highlighted.
- Working search plus category, store and discount filters and a sort control.
- A detail page per deal that shows exactly how its score adds up.
- Tiny first load: the Top 10 ship with the page; the other 25 deals load right
  after first paint. No network at runtime, no framework, no build step.

Run it: `node serve.ts`, then open http://localhost:8080.

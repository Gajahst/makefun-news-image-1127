# makefun-news-image-1127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Gajahst/makefun-news-image-1127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Gajahst/makefun-news-image-1127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

The world's news of Friday 27 November 2026 on one 1024×1024 page: eight lead stories with drawn icons, then 21 short briefs by region (Europe, Americas, Africa, Asia-Pacific, world, markets and culture, sport). Every story was checked against dated reports; stories that happened on 26 November or earlier were left out.

`render/` holds the page (HTML, data, icons) and the script that rendered `entry.png` with headless Chromium. `main.ts` checks the PNG and copies it to `/output/entry.png`, so every run writes the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>

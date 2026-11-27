# NusaStat — National Statistics Portal

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/gshop0164-commits/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/gshop0164-commits/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia, built as plain static files that run offline in a browser on desktop and phone. No build step, no network requests.

## What it shows

- **Overview** — headline indicators for 2020–2024 (population, GDP, inflation, unemployment, poverty, HDI, life expectancy) with a year picker that updates every figure, plus GDP-growth and inflation line charts and the latest releases.
- **Population** — population trend, age-structure bar chart, and what the demographic dividend means.
- **Economy** — GDP by sector, exports trend, trade balance.
- **Prices** — inflation by expenditure group and the 2020–2024 inflation line, with the Bank Indonesia target range.
- **Labour** — unemployment, labour-force participation and informal share, switchable from one chart control.
- **Regions** — searchable, sortable table of 16 provinces (population, poverty, unemployment) plus a largest-provinces bar chart.
- **Publications** — the reports behind the figures, and how each indicator is measured.

Every figure is a real published figure for Indonesia, each labelled with its source (BPS, Bank Indonesia, Ministry of Finance) and year.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

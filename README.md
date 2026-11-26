[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/agitdut/best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/agitdut/best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# HearthBudget — Household Budget Planner

A household budget site that runs entirely in the browser, from its own
static files, with no network request at all. Built for the make.fun bounty
[Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

HearthBudget follows one household — the Alvarez family — through November
2026, and every number on screen is real data you can change:

- **Dashboard** — income in, spent so far, budget left, savings rate; a
  donut chart of spending by category; the five budgets closest to their
  limit; recent transactions; bills coming up.
- **Transactions** — add, edit and delete income and expenses; search and
  filter by category and type. Totals update everywhere at once.
- **Budgets** — one monthly limit per category, with a progress bar that
  turns red over the limit. Any limit can be changed and saved in place.
- **Goals** — three savings goals (emergency fund, summer trip, new sofa)
  with progress bars and an add-funds control.
- **Insights** — a monthly report computed from the household's own
  transactions, a six-month income-vs-spending chart, and five saving habits
  that match what the numbers show.

All data lives in the browser's `localStorage`: reload the page and your
edits are still there; nothing is ever sent anywhere. A "Reset demo data"
button in the footer restores the November seed data.

## Run it

```sh
# serve app/ at http://localhost:8080
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — desktop Chrome, or a phone. No build step,
no dependencies, no network.

## Layout

```
app/
  index.html   page shell: header nav, five hash-routed sections, footer
  style.css    the whole design: warm cream paper, pine green, terracotta
  data.js      categories, budgets, seed transactions, goals, bills, history
  charts.js    small SVG builders (donut chart, six-month bar chart)
  app.js       routing, rendering, add/edit/delete, filters, budget edits
screenshots/  renders of the site itself (desktop + phone)
main.ts        hands the entry in: copies app/ + screenshots/ to /output
               and writes /output/dossier.json with the vendored library
vendor/
  makefun-frontend.ts   the kit's dossier library, unchanged
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` needs Node 22.18 or later and nothing else. Running it twice
writes byte-identical output.

## License

MIT — see [LICENSE](LICENSE).

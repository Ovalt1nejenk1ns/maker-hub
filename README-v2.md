# maker-hub (v2)

Static site built by Python. Topics: Python, 3D printing, woodworking.

    pip install -r requirements.txt
    python scripts/collect.py   # GitHub + HN APIs -> data/feed.json, data/history.csv
    python scripts/build.py     # data + templates -> site/
    python -m http.server -d site

- Add/remove a topic: edit `TOPICS` in `config.py`.
- Trends page: `trends.js` holds the picks (JSON inside `window.TRENDS = {...};`). `build.py` turns it into `trends/index.html`, the home page top stories and search entries. Pushing it deploys the site.
- Change look: `static/style.css` (colors are CSS variables at the top).
- Weekly refresh + deploy: `.github/workflows/refresh-v2.yml` (repo Settings -> Pages -> Source: GitHub Actions).
- Trend charts need 2+ weekly snapshots in `data/history.csv`.

"""data/*.json|csv + content/ + templates/ -> site/ (plain static HTML). Run: python scripts/build.py"""
import csv, json, re, shutil, sys
import markdown
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import quote

from jinja2 import Environment, FileSystemLoader, select_autoescape

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "scripts"))
import config
from charts import bar_chart, line_chart

SITE = ROOT / "site"
env = Environment(loader=FileSystemLoader(ROOT / "templates"),
                  autoescape=select_autoescape(["html"]))


def render(name, out, root, **ctx):
    path = SITE / out
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(env.get_template(name).render(
        root=root, cfg=config, topics=config.TOPICS, **ctx), encoding="utf-8")


def load_json(rel, default):
    p = ROOT / rel
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else default


def md(rel):
    return md_toc(rel)[0]


def md_toc(rel, level=2):
    """Markdown -> (html, [(anchor_id, heading_text), ...]) for headings at `level`.

    The 'toc' extension adds id="..." to every heading, so the list can drive
    jump links on the cheat-sheet sidebar and the home page's reference tiles.
    """
    p = ROOT / rel
    if not p.exists():
        return "", []
    conv = markdown.Markdown(extensions=["tables", "fenced_code", "toc"])
    html = conv.convert(p.read_text(encoding="utf-8"))

    def walk(tokens):
        for t in tokens:
            if t["level"] == level:
                yield t["id"], t["name"]
            yield from walk(t["children"])
    return html, list(walk(conv.toc_tokens))


def momentum(repos, hist_topic, updated):
    """Rank repos by stars gained between the two most recent snapshots (newest tools float up).

    Adds 'gain' (int or None if not enough history) and 'fresh' (created in the last year).
    Total stars only break ties, so a 10-year-old giant no longer outranks a hot new tool.
    """
    dates = sorted({d for pts in hist_topic.values() for d, _ in pts})
    prev, last = (dates[-2], dates[-1]) if len(dates) >= 2 else (None, None)
    year_ago = f"{int(updated[:4]) - 1}{updated[4:]}"
    out = []
    for r in repos:
        by_date = dict(hist_topic.get(r["name"], []))
        gain = by_date[last] - by_date[prev] if prev and prev in by_date and last in by_date else None
        out.append(dict(r, gain=gain, fresh=r.get("created", "") >= year_ago))
    out.sort(key=lambda r: (r["gain"] if r["gain"] is not None else -1, r["stars"]), reverse=True)
    return out, prev


def claude_link(prompt):
    """Link that opens a new Claude chat with the prompt typed in, ready to send."""
    return "https://claude.ai/new?q=" + quote(prompt, safe="")


def demo_prompt(hole):
    """Rabbit hole -> ask Claude for something to play with, not an essay."""
    return (f'Build me an interactive demo of "{hole["title"]}" as an artifact I can play with right away.\n\n'
            f'What caught my eye: {hole["why"]}\n\n'
            "Make it hands-on: let me click, drag, type or turn dials and see (or hear) the result straight away. "
            "Include 3 presets so there's something to try in the first ten seconds. If it's about sound, play real "
            "audio in the browser. If it's a physical craft or a place, simulate the key idea behind it.\n\n"
            "Above the demo, explain the idea in two plain sentences. After it, give me three things to try, "
            f'and one next step if I want to do this for real. Starting point: {hole["url"]}')


def project_prompt(idea, cfg):
    """Project idea -> an interactive preview and plan. Wording depends on the kind of topic."""
    facts = [f'Level: {idea["level"]}', f'Time: {idea["time"]}']
    if idea.get("tools"):
        facts.append(f'Tools: {idea["tools"]}')
    if idea.get("needs"):
        facts.append(f'Needs: {idea["needs"]}')
    if idea.get("blocks"):
        facts.append("Blocks: " + ", ".join(b["t"] for b in idea["blocks"]))
    if cfg.get("project_ask") and not idea.get("grownup"):   # topic wording (kid stories); grown-up projects get the plain ask
        ask = cfg["project_ask"]
    elif cfg.get("kid"):
        ask = ("Build an interactive preview as an artifact that a young child and a parent can play with together: "
               "big colorful blocks to snap in order, a Go button, and a character that acts them out. "
               "Then give me the steps to make it in the real ScratchJr app, and one way to make it sillier.")
    else:
        ask = ("First build an interactive preview as an artifact, so I can see how it works before I start: a simulation, "
               "a diagram I can adjust, or a planner with sizes I can change, whichever suits it best. "
               "Then give me a checklist of parts and tools, the steps in order, and the mistake beginners usually make. "
               "Point out anything that could hurt me or damage the hardware. Ask what I already have before telling me to buy anything.")
    return f'I want to try this project: "{idea["title"]}" ({cfg["label"]}).\n\n{idea["desc"]}\n' + "\n".join(facts) + f"\n\n{ask}"


PER_WEEK = 5                                   # ideas / rabbit holes shown per topic page
LEVELS = {"Beginner": 0, "Intermediate": 1, "Advanced": 2}


def this_week(items, n=PER_WEEK, today=None):
    """Pick this week's n items from a larger pool, in file order, wrapping round at the end.

    The pick changes each Saturday (UTC), in step with the Friday-night refresh, so every
    build during the same week shows the same items.
    """
    if len(items) <= n:
        return items
    week = ((today or date.today()).toordinal() - 6) // 7      # ordinal % 7 == 6 is a Saturday
    start = (week * n) % len(items)
    return [items[(start + j) % len(items)] for j in range(n)]


def build_digest(feed, hist):
    """'This week' strip for the home page: star gainers, fresh news, top HN stories."""
    dates = sorted({d for repos in hist.values() for pts in repos.values() for d, _ in pts})
    gainers, since = [], ""
    if len(dates) >= 2:
        latest, since = dates[-1], dates[-2]
        for key, repos in hist.items():
            if not config.TOPICS.get(key, {}).get("github_queries"):
                continue
            for name, pts in repos.items():
                by_date = dict(pts)                      # one value per date, last wins
                if latest in by_date and since in by_date:
                    gain = by_date[latest] - by_date[since]
                    if gain > 0:
                        gainers.append({"name": name, "topic": key, "gain": gain,
                                        "stars": by_date[latest],
                                        "url": f"https://github.com/{name}"})
        gainers.sort(key=lambda g: g["gain"], reverse=True)

    news, seen, per_topic = [], set(), Counter()
    all_news = [dict(n, topic=k) for k in config.TOPICS for n in feed["topics"][k].get("news", [])]
    for n in sorted(all_news, key=lambda n: n.get("date", ""), reverse=True):
        if n["url"] in seen or per_topic[n["topic"]] >= 3:   # at most 3 per topic
            continue
        seen.add(n["url"]); per_topic[n["topic"]] += 1
        news.append(n)

    hn, seen = [], set()
    all_hn = [dict(s, topic=k) for k in config.TOPICS for s in feed["topics"][k].get("hn", [])]
    for s in sorted(all_hn, key=lambda s: s["points"], reverse=True):
        if s["hn_url"] not in seen:
            seen.add(s["hn_url"]); hn.append(s)

    return {"gainers": gainers[:6], "since": since, "news": news[:10], "hn": hn[:5]}


# trends.js color names -> CSS variables in static/style.css
ACCENTS = {"green": "--up", "amber": "--warn", "purple": "--accent2", "pink": "--hot", "cyan": "--accent"}


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def load_trends():
    """trends.js (written by the Tue/Fri refresh) -> dict ready for trends.html, or None if there's no file.

    The file is `window.TRENDS = {...};` around plain JSON, so json can read it once the wrapper is off.
    A broken file raises: the deploy stops and the last good site stays up.
    """
    p = ROOT / "trends.js"
    if not p.exists():
        return None
    m = re.search(r"^window\.TRENDS\s*=\s*(\{.*\})\s*;?\s*$", p.read_text(encoding="utf-8"), re.M | re.S)
    if not m:
        raise ValueError("trends.js: no `window.TRENDS = {...};` found")
    trends = json.loads(m[1])
    trends["owned"] = trends["count"] = 0
    used = Counter()
    for t in trends["tiles"]:
        t["accent"] = ACCENTS.get(t.get("color"), "--accent")
        check_url(t.get("url"))
    for s in trends["sections"]:
        icon, _, name = s["title"].partition(" ")          # "🔥 GitHub Trending — December 16, 2026"
        s["icon"], s["name"] = icon, name
        s["short"] = name.split(" — ")[0]
        s["id"] = "s-" + slug(s["short"])
        s["accent"] = ACCENTS.get(s.get("color"), "--accent")
        for c in s["items"]:
            if s["type"] == "links":
                check_url(c["url"])
                continue
            base = slug(c["title"])
            used[base] += 1
            c["id"] = base if used[base] == 1 else f"{base}-{used[base]}"
            c["own"] = any(x["text"] == "You own this" for x in c.get("stats", []))
            for l in c.get("links", []):
                check_url(l["url"])
            trends["owned"] += c["own"]
            trends["count"] += 1
    return trends


def check_url(url):
    """Trend links come from the web, so allow only http(s): never javascript: and friends."""
    if url and not re.match(r"https?://", url):
        raise ValueError(f"trends.js: bad link {url!r}")


# Build Stories (static/build-stories): stories made from the kid's ideas live in stories.json.
# A bad file stops the build, so the live page keeps its last good version.
STORY_BLOCKS = {"grass", "dirt", "stone", "doorstone", "cobble", "planks", "log", "leaves", "glass", "white", "red", "blue",
                "yellow", "green", "pink", "purple", "black", "orange", "gold", "diamond", "barn", "roof", "brick", "door",
                "torch", "plate", "dust", "fence", "gate", "post", "ladder", "lantern", "hay", "water", "flagR", "flagB", "air"}
STORY_ENTS = {"cow", "sheep", "pig", "boat", "trough", "cart"}
STORY_FINALES = {"party", "enter", "night"}
BUILTIN_STORIES = {"castle", "treehouse", "door", "coaster", "farm", "rocket", "bridge", "house"}


def check_stories():
    path = ROOT / "static/build-stories/stories.json"
    if not path.exists():
        return 0
    stories = json.loads(path.read_text(encoding="utf-8"))
    errs, ids = [], set(BUILTIN_STORIES)

    def text(v, n, where):
        if not isinstance(v, str) or not v.strip() or len(v) > n or re.search(r"[<>]|https?:|www\.", v):
            errs.append(f"{where}: text missing, longer than {n} or not allowed")

    def xy(x, y, where):
        if not (isinstance(x, (int, float)) and isinstance(y, (int, float)) and 0 <= x <= 15 and 0 <= y <= 10):
            errs.append(f"{where}: position {x},{y} is off the 16 x 11 grid")

    if not isinstance(stories, list) or len(stories) > 60:
        raise SystemExit("stories.json must be a list of at most 60 stories")
    for n, st in enumerate(stories):
        w = f"story {n + 1}"
        sid = st.get("id", "")
        if not re.fullmatch(r"[a-z0-9-]{2,40}", sid or "") or sid in ids:
            errs.append(f"{w}: id must be a new lowercase slug")
        ids.add(sid)
        text(st.get("title"), 40, w + " title")
        text(st.get("emoji"), 8, w + " emoji")
        text(st.get("from"), 80, w + " from")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(st.get("added", ""))):
            errs.append(f"{w}: added must be YYYY-MM-DD")
        if st.get("terrain", "grass") not in ("grass", "river"):
            errs.append(f"{w}: terrain must be grass or river")
        steps = st.get("steps") or []
        if not 4 <= len(steps) <= 9:
            errs.append(f"{w}: needs 4 to 9 steps")
        cells = 0
        for k, sp in enumerate(steps):
            sw = f"{w} step {k + 1}"
            text(sp.get("say"), 100, sw + " say")
            text(sp.get("job"), 100, sw + " job")
            last = k == len(steps) - 1
            if last:
                if sp.get("finale") not in STORY_FINALES:
                    errs.append(f"{sw}: last step needs a finale: {sorted(STORY_FINALES)}")
                for f in ("door", "pip"):
                    if f in sp and not (isinstance(sp[f], (int, float)) and 0 <= sp[f] <= 15):
                        errs.append(f"{sw}: {f} must be 0-15")
                if sp.get("finale") == "enter" and "door" not in sp:
                    errs.append(f"{sw}: the enter finale needs a door x")
            elif "finale" in sp:
                errs.append(f"{sw}: only the last step has a finale")
            for c in sp.get("add", []):
                if isinstance(c, list) and len(c) == 6 and c[0] == "R":
                    _, x1, y1, x2, y2, t = c
                    xy(x1, y1, sw); xy(x2, y2, sw)
                    if isinstance(x1, int) and isinstance(x2, int) and isinstance(y1, int) and isinstance(y2, int):
                        cells += max(0, x2 - x1 + 1) * max(0, y2 - y1 + 1)
                elif isinstance(c, list) and len(c) == 3:
                    x1, y1, t = c
                    xy(x1, y1, sw); cells += 1
                else:
                    errs.append(f"{sw}: a block is [x, y, type] or [\"R\", x1, y1, x2, y2, type]"); continue
                if t not in STORY_BLOCKS:
                    errs.append(f"{sw}: unknown block type {t!r}")
            for e in sp.get("ents", []):
                if e.get("t") not in STORY_ENTS:
                    errs.append(f"{sw}: unknown creature {e.get('t')!r}")
                xy(e.get("x"), e.get("y"), sw)
        if cells > 220:
            errs.append(f"{w}: too many blocks ({cells}, max 220)")
    if errs:
        raise SystemExit("stories.json is not valid:\n  " + "\n  ".join(errs))
    return len(stories)


def main():
    n_stories = check_stories()
    feed = json.loads((ROOT / "data/feed.json").read_text(encoding="utf-8"))
    for key in config.TOPICS:               # a topic added since the last refresh: empty until collect.py runs
        feed["topics"].setdefault(key, {"repos": [], "hn": [], "news": []})
        feed["topics"][key].setdefault("videos", [])
        if not config.TOPICS[key].get("github_queries"):     # topic has no repo radar: ignore repos from older data
            feed["topics"][key]["repos"] = []
        if not config.TOPICS[key].get("hn_query"):
            feed["topics"][key]["hn"] = []
    hist = defaultdict(lambda: defaultdict(list))  # topic -> repo -> [(date, stars)]
    hp = ROOT / "data/history.csv"
    if hp.exists():
        with hp.open(encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                hist[r["topic"]][r["repo"]].append((r["date"], int(r["stars"])))

    if SITE.exists():
        shutil.rmtree(SITE)
    shutil.copytree(ROOT / "static", SITE)

    all_tips = load_json("content/tips.json", {})
    label = {k: f'{c["icon"]} {c["label"]}' for k, c in config.TOPICS.items()}
    site_tips = [{"t": t, "s": label[k]} for k in config.TOPICS for t in all_tips.get(k, [])]
    trends = load_trends()
    common = dict(updated=feed["updated"], page_tips=site_tips, trends=trends)
    search = []      # site-wide search index: t=title, u=url, k=kind, s=topic
    home_ideas, home_holes = [], []
    app_counts = {}
    reference, fresh_tools, seen_tools = [], [], set()

    def add(title, url, kind, key):
        if title and url:
            search.append({"t": title, "u": url, "k": kind, "s": label[key]})

    if trends:
        render("trends.html", "trends/index.html", "../", **common)
        search.append({"t": "Trends: this week's picks", "u": "trends/index.html", "k": "Page", "s": "⚡ Trends"})
        for s in trends["sections"]:
            if s["type"] == "links":
                continue
            for c in s["items"]:
                search.append({"t": f'{c["title"]}: {c["desc"]}', "u": f'trends/index.html#{c["id"]}',
                               "k": "Trend", "s": f'{s["icon"]} {s["short"]}'})

    for key, cfg in config.TOPICS.items():
        t = feed["topics"][key]
        resources = load_json(f"data/resources/{key}.json", [])
        ideas_pool = load_json(f"content/ideas/{key}.json", [])
        apps = load_json(f"content/apps/{key}.json", [])            # my own apps for this topic
        app_counts[key] = len(apps)
        holes_pool = load_json(f"content/adjacent/{key}.json", [])
        shelf = load_json(f"content/shelf/{key}.json", [])           # games I own -> "what should we play?" picker
        trynext = this_week(load_json(f"content/trynext/{key}.json", []), n=6)   # "if you like X, try Y"
        ideas = sorted(ideas_pool if cfg.get("projects") else this_week(ideas_pool), key=lambda i: LEVELS.get(i["level"], 1))
        for a in holes_pool:
            a["demo"] = claude_link(demo_prompt(a))
        for i in ideas:
            i["demo"] = claude_link(project_prompt(i, cfg))
        adjacent = this_week(holes_pool)
        sheet_html, sheet_toc = md_toc(f"content/cheatsheets/{key}.md")
        has_sheet = bool(sheet_html)
        quickref, quickref_toc = md_toc(f"content/quickref/{key}.md", level=3)
        radar, radar_since = momentum(t["repos"], hist[key], feed["updated"])
        reference.append({"key": key, "toc": sheet_toc, "has_sheet": has_sheet,
                          "quickref": bool(quickref), "resources": sum(len(g["items"]) for g in resources)})
        for r in radar:
            if r["fresh"] and r["name"] not in seen_tools:
                seen_tools.add(r["name"]); fresh_tools.append(dict(r, topic=key))
        tips = [{"t": x, "s": label[key]} for x in all_tips.get(key, [])]
        render("topic.html", f"{key}/index.html", "../", key=key, t=t, tcfg=cfg,
               resources=resources, has_sheet=has_sheet, quickref=quickref, apps=apps,
               quickref_toc=quickref_toc, sheet_toc=sheet_toc, radar=radar, radar_since=radar_since,
               ideas=ideas, adjacent=adjacent, ideas_total=len(ideas_pool),
               shelf=shelf, trynext=trynext,
               holes_total=len(holes_pool), **{**common, "page_tips": tips or site_tips})
        if has_sheet:
            render("cheatsheet.html", f"{key}/cheatsheet/index.html", "../../",
                   key=key, tcfg=cfg, body=sheet_html, toc=sheet_toc,
                   **{**common, "page_tips": tips or site_tips})
            add(f'{cfg["label"]} cheat sheet', f"{key}/cheatsheet/index.html", "Cheat sheet", key)

        add(cfg["label"], f"{key}/index.html", "Topic", key)
        for ap in apps:
            add(f'{ap["title"]}: {ap["desc"]}', ap["play"] or ap["repo"], "My app", key)
        for n in t.get("news", []):
            add(n["title"], n["url"], "News", key)
        for r in t.get("repos", []):
            add(f'{r["name"]}: {r.get("desc") or ""}'.rstrip(": "), r["url"], "Repo", key)
        for s in t.get("hn", []):
            add(s["title"], s["url"], "Hacker News", key)
        for v in t.get("videos", []):
            add(v["title"], v["url"], "Video", key)
        for g in shelf:
            add(f'{g["name"]}: {g.get("win") or g.get("vibe", "")}'.rstrip(": "), f"{key}/index.html#tonight", "On my shelf", key)
        for x in load_json(f"content/trynext/{key}.json", []):
            add(f'{x["title"]}: {x["why"]}', x["url"], "Try next", key)
        for g in resources:
            for r in g["items"]:
                add(f'{r["title"]}: {r.get("note", "")}'.rstrip(": "), r["url"], "Resource", key)
        for i, idea in enumerate(ideas, 1):
            url = f"{key}/index.html#idea-{i}"
            add(f'{idea["title"]}: {idea["desc"]}', url, "Project idea", key)
            home_ideas.append({"t": idea["title"], "d": idea["desc"], "s": label[key], "u": url,
                               "m": f'{idea["level"]} · {idea["time"]}', "c": idea["demo"], "l": "Open the project"})
        for a in holes_pool:
            add(f'{a["title"]}: {a["why"]}', a["url"], "Rabbit hole", key)
            home_holes.append({"t": a["title"], "d": a["why"], "u": a["url"],
                               "s": f"Next door to {label[key]}", "m": a.get("how", ""), "c": a["demo"], "l": "Visit the site"})

    fresh_tools.sort(key=lambda r: (r["gain"] or 0, r["stars"]), reverse=True)
    render("index.html", "index.html", "", feed=feed, digest=build_digest(feed, hist),
           reference=reference, fresh_tools=fresh_tools[:6], app_counts=app_counts,
           home_ideas=home_ideas, home_holes=home_holes, **common)

    dash = {}
    for key, cfg in config.TOPICS.items():
        if not cfg.get("github_queries"):          # no repo radar for this topic, so nothing to chart
            continue
        repos = feed["topics"][key]["repos"]
        langs = Counter(r["language"] for r in repos if r["language"] != "—")
        # repos with >=2 snapshots can be drawn as a trend line
        tracked = {n: p for n, p in hist[key].items() if len(p) >= 2}
        top = sorted(tracked, key=lambda n: tracked[n][-1][1], reverse=True)[:6]
        dash[key] = {
            "bars": bar_chart([(r["name"], r["stars"]) for r in repos]),
            "langs": bar_chart(langs.most_common(6)),
            "trend": line_chart({n: tracked[n] for n in top}),
            "snapshots": len({d for p in hist[key].values() for d, _ in p}),
            "legend": top,
        }
    render("dashboards.html", "dashboards/index.html", "../", dash=dash, **common)
    add_dash = {"t": "Dashboards: star charts and trends", "u": "dashboards/index.html", "k": "Page", "s": "📊 Dashboards"}
    (SITE / "search.json").write_text(json.dumps(search + [add_dash], ensure_ascii=False), encoding="utf-8")
    print(f"built {sum(1 for _ in SITE.rglob('*.html'))} pages, {len(search) + 1} search entries -> {SITE}")


if __name__ == "__main__":
    main()

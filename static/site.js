/* Maker Hub: search, rotating tips and "surprise me". No dependencies. */
(function () {
  var root = document.body.getAttribute("data-root") || "";
  function pick(xs) { return xs[Math.floor(Math.random() * xs.length)]; }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function href(u) { return /^https?:/.test(u) ? u : root + u; }

  /* Did you know? */
  var tip = document.getElementById("tip");
  if (tip) {
    var tips = JSON.parse(tip.getAttribute("data-tips") || "[]"), last = null;
    var show = function () {
      if (!tips.length) return;
      var t = pick(tips);
      if (tips.length > 1) while (t === last) t = pick(tips);
      last = t;
      tip.querySelector(".tip-text").textContent = t.t;
      tip.querySelector(".tip-src").textContent = t.s;
    };
    show();
    var next = tip.querySelector("button");
    if (next) { next.hidden = false; next.addEventListener("click", show); }
  }

  /* Search */
  var box = document.getElementById("q"), out = document.getElementById("results"), index = null;
  if (box && out) {
    var load = function () {
      if (index) return Promise.resolve(index);
      return fetch(root + "search.json").then(function (r) { return r.json(); })
        .then(function (d) {
          d.forEach(function (x) { x.h = (x.t + " " + x.k + " " + x.s).toLowerCase(); });
          index = d; return d;
        });
    };
    var run = function () {
      var words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
      out.textContent = "";
      if (!words.length) { out.hidden = true; return; }
      load().then(function (d) {
        var hits = d.filter(function (x) { return words.every(function (w) { return x.h.indexOf(w) >= 0; }); });
        out.textContent = "";
        if (!hits.length) out.appendChild(el("p", "muted", "Nothing found. Try a shorter word."));
        hits.slice(0, 12).forEach(function (x) {
          var a = el("a", "hit");
          a.href = href(x.u);
          a.appendChild(el("span", "kind", x.k));
          a.appendChild(el("span", "", x.t.length > 110 ? x.t.slice(0, 107) + "…" : x.t));
          a.appendChild(el("span", "muted", x.s));
          out.appendChild(a);
        });
        if (hits.length > 12) out.appendChild(el("p", "muted", (hits.length - 12) + " more. Add a word to narrow it down."));
        out.hidden = false;
      }).catch(function () {
        out.textContent = ""; out.appendChild(el("p", "muted", "Search could not load.")); out.hidden = false;
      });
    };
    box.addEventListener("input", run);
    box.addEventListener("focus", function () { load().catch(function () {}); if (box.value) run(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { out.hidden = true; box.blur(); }
      var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if ((e.key === "/" && !typing) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); box.focus(); box.select(); }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search")) out.hidden = true;
    });
  }

  /* Surprise me: highlight a random project idea on a topic page */
  var sb = document.getElementById("surprise");
  if (sb) {
    sb.hidden = false;
    sb.addEventListener("click", function () {
      var cards = [].slice.call(document.querySelectorAll(".idea:not([hidden])"));
      if (!cards.length) return;
      var cur = document.querySelector(".idea.pick"), c = pick(cards);
      if (cards.length > 1) while (c === cur) c = pick(cards);
      if (cur) cur.classList.remove("pick");
      c.classList.add("pick");
      c.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* Claude demo links: also copy the prompt, in case Claude opens with an empty box */
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".demo, .idea-demo, .idea-title");
    if (!a || a.hostname !== "claude.ai" || !navigator.clipboard) return;
    navigator.clipboard.writeText(new URL(a.href).searchParams.get("q") || "").catch(function () {});
  });

  /* Project filters (wood page): hand tools, power tools, quick, with a kid */
  var pf = document.querySelector(".proj-filter");
  if (pf) {
    pf.hidden = false;
    pf.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      [].forEach.call(pf.children, function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      var f = b.getAttribute("data-f");
      [].forEach.call(document.querySelectorAll(".idea[data-f]"), function (c) {
        c.hidden = !!f && c.getAttribute("data-f").split(" ").indexOf(f) < 0;
      });
    });
  }

  /* Trends: show only cards for gear I own */
  var gear = document.getElementById("gear");
  if (gear) {
    gear.hidden = false;
    gear.addEventListener("click", function () {
      var on = document.body.classList.toggle("gear-only");
      gear.setAttribute("aria-pressed", on);
    });
  }

  /* Game night picker: filter the shelf by players and time, then "roll" for a game */
  [].forEach.call(document.querySelectorAll(".picker"), function (box) {
    var shelf = JSON.parse(box.getAttribute("data-shelf") || "[]");
    var chips = [].slice.call(box.querySelectorAll(".shelf li"));
    var out = box.querySelector("#pc"), players = 4, len = "any", last = -1;
    var fits = function (g) {
      var p = g.players, okP = !p || (players >= p[0] && players <= p[1]);
      var okL = len === "any" || !g.length || g.length === "any" || g.length === len;
      return okP && okL;
    };
    var refresh = function () {
      out.textContent = players;
      chips.forEach(function (c) { c.classList.toggle("out", !fits(shelf[+c.getAttribute("data-i")])); });
    };
    [].forEach.call(box.querySelectorAll(".step"), function (b) {
      b.addEventListener("click", function () { players = Math.max(1, Math.min(18, players + +b.getAttribute("data-d"))); refresh(); });
    });
    [].forEach.call(box.querySelectorAll(".seg button"), function (b) {
      b.addEventListener("click", function () {
        [].forEach.call(box.querySelectorAll(".seg button"), function (x) { x.classList.remove("on"); });
        b.classList.add("on"); len = b.getAttribute("data-len"); refresh();
      });
    });
    var v = box.querySelector(".verdict"), roll = box.querySelector(".roll");
    var show = function (i) {
      var g = shelf[i];
      v.querySelector(".v-name").textContent = g.icon + " " + g.name;
      var meta = [];
      if (g.players) meta.push(g.players[0] === g.players[1] ? g.players[0] + " players" : g.players[0] + "–" + g.players[1] + " players");
      if (g.age) meta.push("ages " + g.age);
      if (g.minutes) meta.push(g.minutes);
      if (g.vibe) meta.push(g.vibe);
      v.querySelector(".v-meta").textContent = meta.join(" · ");
      v.querySelector(".v-win").textContent = g.win ? "How to win: " + g.win : "";
      var links = v.querySelector(".v-links"); links.textContent = "";
      if (g.sheet) { var a = el("a", "", "Rules & scoring →"); a.href = "cheatsheet/index.html#" + g.sheet; links.appendChild(a); }
      if (g.app) { var b = el("a", "", "▶ Open the scorekeeper"); b.href = g.app; links.appendChild(b); }
      chips.forEach(function (c) { c.classList.toggle("hit", +c.getAttribute("data-i") === i); });
    };
    if (roll) roll.addEventListener("click", function () {
      var pool = shelf.map(function (g, i) { return i; }).filter(function (i) { return fits(shelf[i]); });
      if (!pool.length) { v.classList.remove("done"); v.querySelector(".v-name").textContent = "Nothing on the shelf fits. Try another player count."; v.querySelector(".v-meta").textContent = ""; v.querySelector(".v-win").textContent = ""; v.querySelector(".v-links").textContent = ""; return; }
      var target = pick(pool);
      if (pool.length > 1) while (target === last) target = pick(pool);
      last = target;
      var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var ticks = still ? 0 : 12, n = 0;
      v.classList.remove("done"); roll.classList.add("rolling"); roll.disabled = true;
      (function spin() {
        if (n++ < ticks) { show(pick(pool)); setTimeout(spin, 50 + n * 12); return; }
        show(target); v.classList.add("done"); roll.classList.remove("rolling"); roll.disabled = false;
      })();
    });
    refresh();
  });

  /* "2026-11-20" -> "yesterday" / "3d ago", computed in the browser so it stays true between weekly builds */
  [].forEach.call(document.querySelectorAll("time[data-ago]"), function (t) {
    var d = new Date(t.getAttribute("datetime") + "T12:00:00");
    if (isNaN(d)) return;
    var days = Math.round((Date.now() - d) / 864e5);
    t.title = t.getAttribute("datetime");
    t.textContent = days <= 0 ? "today" : days === 1 ? "yesterday" : days < 14 ? days + "d ago"
      : days < 60 ? Math.round(days / 7) + "w ago" : t.getAttribute("datetime");
  });

  /* Sticky section nav: highlight the section currently on screen */
  var navLinks = [].slice.call(document.querySelectorAll(".subnav a[href^='#']"));
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove("on"); });
        var a = byId[en.target.id];
        if (a) { a.classList.add("on"); a.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });   // a section counts as "current" when it crosses the upper third
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* Home page: random pickers (rabbit holes, project ideas) */
  [].forEach.call(document.querySelectorAll(".roller"), function (box) {
    var items = JSON.parse(box.getAttribute("data-items") || "[]"), shown = null;
    var roll = function () {
      if (!items.length) return;
      var i = pick(items);
      if (items.length > 1) while (i === shown) i = pick(items);
      shown = i;
      var a = box.querySelector(".idea-title");
      a.textContent = i.t; a.href = i.c;
      box.querySelector(".idea-demo").href = i.c;
      var more = box.querySelector(".idea-more");
      more.href = href(i.u); more.textContent = i.l + " →";
      box.querySelector(".idea-desc").textContent = i.d;
      box.querySelector(".idea-meta").textContent = i.m ? i.s + " · " + i.m : i.s;
    };
    roll();
    var again = box.querySelector("button");
    if (again) { again.hidden = false; again.addEventListener("click", roll); }
  });

  /* Topic chips: keep the current page's chip in view and fade the edge while more chips are hidden */
  var nav = document.querySelector("nav.chips");
  if (nav) {
    var cur = nav.querySelector(".chip.on");
    if (cur) {
      var r = cur.getBoundingClientRect(), n = nav.getBoundingClientRect();
      if (r.right > n.right) nav.scrollLeft += r.left - n.left - 40;
    }
    var edge = function () { nav.classList.toggle("more", nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4); };
    nav.addEventListener("scroll", edge, { passive: true });
    window.addEventListener("resize", edge);
    edge();
  }

  /* "Make your own build story": pick or type an idea, then open Claude with the story prompt */
  var sm = document.querySelector(".story-maker");
  if (sm) {
    var ask = sm.getAttribute("data-ask"), go = sm.querySelector(".story-go"), own = sm.querySelector("#story-idea"),
        hint = sm.querySelector(".story-pick-hint"), picks = [].slice.call(sm.querySelectorAll(".story-picks button")), idea = "";
    var set = function (v) {
      idea = v.trim();
      go.href = idea ? "https://claude.ai/new?q=" + encodeURIComponent(ask.replace("{idea}", idea)) : "#";
      go.setAttribute("aria-disabled", idea ? "false" : "true");
      hint.hidden = !!idea;
    };
    picks.forEach(function (b) {
      b.addEventListener("click", function () {
        picks.forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
        own.value = "";
        set(b.getAttribute("data-idea"));
      });
    });
    own.addEventListener("input", function () {
      picks.forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
      set(own.value);
    });
  }
})();

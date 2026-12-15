(function () {
  "use strict";

  var P = window.PROFILE;
  var app = document.getElementById("app");
  if (!P) {
    app.textContent = "profile.js could not be loaded. Check it for a missing comma or quote.";
    return;
  }

  // ---------- helpers ----------
  function has(v) { return v !== undefined && v !== null && String(v).trim() !== ""; }
  function list(v) { return Array.isArray(v) ? v : []; }

  function el(tag, props) {
    var n = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === undefined || v === null || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v; // only used for our own static SVG icons
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(n, arguments[i]);
    return n;
  }
  function append(n, c) {
    // 0 comes from "list.length && ..." patterns when a list is empty; skip it.
    if (c === undefined || c === null || c === false || c === 0) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(n, x); }); return; }
    n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  function section(id, title) {
    var s = el("section", { class: "sec", id: id }, el("h2", { class: "sec-h", text: title }));
    for (var i = 2; i < arguments.length; i++) append(s, arguments[i]);
    return s;
  }
  function thumbOf(src) { return /\.webp$/i.test(src) ? src.replace(/\.webp$/i, "-thumb.webp") : src; }
  function logo(src, alt, cls) {
    if (!has(src)) return null;
    var img = el("img", { src: src, alt: alt || "", width: "48", height: "48", loading: "lazy", decoding: "async" });
    var wrap = el("span", { class: "logo " + (cls || "") }, img);
    img.addEventListener("error", function () { wrap.remove(); });
    return wrap;
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u) ? u : null; }

  var ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>',
    fl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>'
  };

  var pl = P.player || {};
  var L = P.links || {};
  var fullName = [pl.firstName, pl.lastName].filter(has).join(" ");
  var igUrl = has(L.instagram) ? "https://www.instagram.com/" + encodeURIComponent(L.instagram.replace(/^@/, "")) + "/" : null;
  var flUrl = has(L.fieldlevel) ? safeUrl(L.fieldlevel) : null;
  var ytChan = has(L.youtubeChannel) ? safeUrl(L.youtubeChannel) : null;
  var hudlUrl = has(L.hudl) ? safeUrl(L.hudl) : null;
  var mailto = has(L.email) ? "mailto:" + L.email + "?subject=" + encodeURIComponent("Recruiting: " + fullName + " (Class of " + pl.gradYear + ")") : null;

  document.title = [fullName, pl.positionsShort, has(pl.gradYear) ? "Class of " + pl.gradYear : "", pl.club].filter(has).join(" | ");

  // ---------- hero ----------
  var hero = el("header", { class: "hero" });
  if (has(pl.heroPhoto)) {
    var hi = el("img", {
      src: pl.heroPhoto,
      srcset: thumbOf(pl.heroPhoto) + " 600w, " + pl.heroPhoto + " 1170w",
      style: has(pl.heroFocus) ? "object-position:" + pl.heroFocus.replace(/[^\d.% a-z]/gi, "") : null,
      sizes: "(max-width: 760px) 100vw, 760px",
      alt: fullName + " making a play",
      fetchpriority: "high",
      decoding: "async"
    });
    hi.addEventListener("error", function () { hi.remove(); });
    hero.append(hi);
  }
  if (has(pl.jersey)) hero.append(el("div", { class: "jersey", "aria-label": "Jersey number " + pl.jersey, text: "#" + pl.jersey }));
  hero.append(el("div", { class: "hero-inner" },
    el("h1", { class: "name" }, pl.firstName, " ", el("span", { text: pl.lastName })),
    el("div", { class: "hero-meta", text: [has(pl.gradYear) ? "Class of " + pl.gradYear : "", pl.positionsShort].filter(has).join(" · ") })
  ));
  app.append(hero);

  var intro = el("div", { class: "intro" });
  var badges = list(pl.badges).filter(has);
  if (badges.length) intro.append(el("div", { class: "badges" }, badges.map(function (b) { return el("span", { class: "badge", text: b }); })));
  intro.append(el("p", { class: "sub", text: [pl.school, pl.club, [pl.city, pl.state].filter(has).join(", ")].filter(has).join(" · ") }));

  var actions = el("div", { class: "actions" },
    el("a", { class: "btn", href: "#film" }, el("span", { html: ICON.play, style: "display:inline-flex;fill:currentColor" }), "Watch film"),
    el("a", { class: "btn ghost", href: "#contact" }, "Contact"),
    flUrl && el("a", { class: "btn ghost", href: flUrl, target: "_blank", rel: "noopener" }, el("span", { html: ICON.fl, style: "display:inline-flex" }), "FieldLevel"),
    el("button", { class: "btn quiet", type: "button", onclick: function () { window.print(); } }, el("span", { html: ICON.print, style: "display:inline-flex" }), "Print résumé"),
    igUrl && el("a", { class: "btn quiet", href: igUrl, target: "_blank", rel: "noopener" }, el("span", { html: ICON.insta, style: "display:inline-flex" }), "Instagram")
  );
  intro.append(actions);

  var social = el("div", { class: "social" },
    mailto && el("a", { href: mailto, "aria-label": "Email " + pl.firstName, html: ICON.mail }),
    igUrl && el("a", { href: igUrl, target: "_blank", rel: "noopener", "aria-label": "Instagram", html: ICON.insta }),
    flUrl && el("a", { href: flUrl, target: "_blank", rel: "noopener", "aria-label": "FieldLevel profile", html: ICON.fl }),
    ytChan && el("a", { href: ytChan, target: "_blank", rel: "noopener", "aria-label": "YouTube", html: ICON.yt })
  );
  if (social.children.length) intro.append(social);
  app.append(intro);

  // ---------- big stage ----------
  var events = list(P.bigStage).filter(function (e) { return has(e.event); });
  if (events.length) {
    app.append(section("big-stage", "Big stage",
      el("div", { class: "events" }, events.map(function (e) {
        var stats = list(e.stats).filter(function (s) { return has(s.value); });
        return el("article", { class: "event" + (e.featured ? " featured" : "") },
          el("div", { class: "event-head" },
            logo(e.logo, (e.team || "") + " logo"),
            el("div", { class: "event-body" },
              el("div", { class: "event-top" },
                el("div", { class: "event-name", text: e.event }),
                has(e.year) && el("div", { class: "event-year", text: e.year })
              ),
              el("div", { class: "event-sub", text: [e.team, e.location, e.result].filter(has).join(" · ") })
            )
          ),
          has(e.honor) && el("span", { class: "badge", text: e.honor }),
          stats.length && el("div", { class: "event-stats" }, stats.map(function (s) {
            return el("span", null, el("b", { text: s.value }), s.label);
          }))
        );
      }))
    ));
  }

  // ---------- measurables ----------
  var meas = list(P.measurables).filter(function (m) { return has(m.value); });
  if (meas.length) {
    app.append(section("measurables", "Measurables",
      el("div", { class: "tiles" }, meas.map(function (m) {
        return el("div", { class: "tile" }, el("b", { text: m.value }), el("span", { text: m.label }), has(m.date) && el("small", { text: m.date }));
      }))
    ));
  }

  // ---------- film ----------
  var V = P.video || {};
  var filmBody;
  if (has(V.youtubeId)) {
    var id = encodeURIComponent(V.youtubeId.trim());
    var poster = has(V.poster) ? V.poster : "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    filmBody = el("button", { class: "yt", type: "button", "aria-label": "Play " + (V.title || "highlight video") },
      el("img", { src: poster, alt: "", loading: "lazy", decoding: "async" }),
      el("span", { class: "play", html: ICON.play }),
      el("span", { class: "yt-label", text: [V.title, V.length].filter(has).join(" · ") })
    );
    filmBody.addEventListener("click", function () {
      var f = el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1",
        title: V.title || "Highlight video",
        allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen",
        allowfullscreen: "true"
      });
      filmBody.replaceChildren(f);
      filmBody.style.cursor = "default";
    }, { once: true });
  } else {
    filmBody = el("div", { class: "film-empty", text: "New highlight film coming soon" });
  }
  var filmLinks = el("div", { class: "film-links" },
    ytChan && el("a", { href: ytChan, target: "_blank", rel: "noopener", text: "More on YouTube ↗" }),
    flUrl && el("a", { href: flUrl, target: "_blank", rel: "noopener", text: "FieldLevel profile ↗" }),
    hudlUrl && el("a", { href: hudlUrl, target: "_blank", rel: "noopener", text: "Full game film on Hudl ↗" })
  );
  app.append(section("film", "Highlights", filmBody, filmLinks.children.length ? filmLinks : null));

  // ---------- gallery + lightbox ----------
  var photos = list(P.gallery).filter(function (g) { return has(g.src); });
  if (photos.length) {
    var ok = photos.map(function () { return true; });
    var grid = el("div", { class: "gallery" });
    photos.forEach(function (g, i) {
      var img = el("img", {
        src: thumbOf(g.src), alt: g.caption || (fullName + " action photo"), loading: "lazy", decoding: "async",
        style: has(g.focus) ? "object-position:" + g.focus.replace(/[^\d.% a-z]/gi, "") : null
      });
      var b = el("button", { type: "button", "aria-label": "View photo" + (g.caption ? ": " + g.caption : "") }, img);
      img.addEventListener("error", function () {
        ok[i] = false;
        img.remove();
        b.append(el("span", { class: "missing-label", text: "Photo " + (i + 1) }));
        b.setAttribute("aria-label", "Photo not added yet");
      });
      b.addEventListener("click", function () { if (ok[i]) openLb(i); });
      grid.append(b);
    });
    app.append(section("gallery", "Gallery", grid));

    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lb-img");
    var lbCap = document.getElementById("lb-cap");
    var cur = 0;
    var openLb = function (i) {
      cur = i;
      lbImg.src = photos[i].src;
      lbImg.alt = photos[i].caption || (fullName + " action photo");
      lbCap.textContent = photos[i].caption || "";
      if (!lb.open) lb.showModal();
    };
    var lastDir = 1;
    lbImg.addEventListener("error", function () {
      // Photo listed in profile.js but file missing: skip it.
      ok[cur] = false;
      if (ok.some(Boolean)) step(lastDir); else lb.close();
    });
    var step = function (d) {
      lastDir = d;
      for (var n = 1; n <= photos.length; n++) {
        var j = (cur + d * n + photos.length) % photos.length;
        if (ok[j]) { openLb(j); return; }
      }
    };
    lb.querySelector(".lb-close").addEventListener("click", function () { lb.close(); });
    lb.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.tagName === "FIGURE") lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
    var tx = null;
    lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      tx = null;
    });
  }

  // ---------- résumé ----------
  var teams = list(P.teams).filter(function (t) { return has(t.name); });
  var awards = list(P.awards).filter(function (a) { return has(a.name); });
  var positions = [has(pl.offense) && ["Offense", pl.offense], has(pl.defense) && ["Defense", pl.defense]].filter(Boolean);
  if (teams.length || awards.length || positions.length) {
    var rowsOf = function (items) {
      return el("div", { class: "rows" }, items.map(function (r) {
        return el("div", { class: "row" },
          el("div", { class: "r-start" },
            logo(r[3], r[0] + " logo", "sm"),
            el("div", null, el("div", { class: "r-main", text: r[0] }), has(r[1]) && el("div", { class: "r-sub", text: r[1] }))
          ),
          has(r[2]) && el("div", { class: "r-end", text: r[2] })
        );
      }));
    };
    app.append(section("resume", "Résumé",
      positions.length && el("div", { class: "sub-h", text: "Positions" }),
      positions.length && rowsOf(positions.map(function (p) { return [p[1], "", p[0]]; })),
      teams.length && el("div", { class: "sub-h", text: "Teams" }),
      teams.length && rowsOf(teams.map(function (t) { return [t.name, t.detail, t.years, t.logo]; })),
      awards.length && el("div", { class: "sub-h", text: "Honors" }),
      awards.length && rowsOf(awards.map(function (a) { return [a.name, "", a.year]; }))
    ));
  }

  // ---------- academics ----------
  var A = P.academics || {};
  var E = P.eligibility || {};
  var aTiles = [
    has(A.gpa) && [A.gpa, "GPA", has(A.gpaScale) ? "on " + A.gpaScale + " scale" : ""],
    has(A.apHonors) && [A.apHonors, "AP courses", ""],
    has(A.intendedMajor) && [A.intendedMajor, "Intended major", ""],
    has(A.testScores) && [A.testScores, "Test scores", ""]
  ].filter(Boolean);
  var honors = list(A.honors).filter(has);
  var elig = [has(E.ncaaId) && ["NCAA Eligibility Center ID", "", E.ncaaId], has(E.naiaId) && ["NAIA Eligibility Center ID", "", E.naiaId]].filter(Boolean);
  if (aTiles.length || honors.length || elig.length) {
    app.append(section("academics", "Academics",
      aTiles.length && el("div", { class: "tiles" }, aTiles.map(function (t) {
        var big = String(t[0]).length > 6;
        return el("div", { class: "tile" }, el("b", { text: t[0], style: big ? "font-size:24px;padding:5px 0" : null }), el("span", { text: t[1] }), has(t[2]) && el("small", { text: t[2] }));
      })),
      honors.length && el("div", { class: "sub-h", text: "Academic honors" }),
      honors.length && el("div", { class: "rows" }, honors.map(function (h) { return el("div", { class: "row" }, el("div", { class: "r-main", text: h })); })),
      elig.length && el("div", { class: "sub-h", text: "Eligibility" }),
      elig.length && el("div", { class: "rows" }, elig.map(function (r) { return el("div", { class: "row" }, el("div", { class: "r-main", text: r[0] }), el("div", { class: "r-end", text: r[2] })); }))
    ));
  }

  // ---------- schedule (future only) ----------
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var upcoming = list(P.schedule)
    .filter(function (s) { return has(s.date) && has(s.event); })
    .map(function (s) { return { s: s, d: new Date(s.date + "T12:00:00") }; })
    .filter(function (x) { return !isNaN(x.d) && x.d >= today; })
    .sort(function (a, b) { return a.d - b.d; });
  if (upcoming.length) {
    app.append(section("schedule", "Upcoming",
      el("div", { class: "sched" }, upcoming.map(function (x) {
        return el("div", null,
          el("b", { text: x.d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) }),
          [x.s.event, x.s.location].filter(has).join(" · ")
        );
      }))
    ));
  }

  // ---------- contact ----------
  var contacts = list(P.contacts).filter(function (c) { return has(c.name) || has(c.email); });
  app.append(section("contact", "Contact",
    el("div", { class: "contacts" }, contacts.map(function (c) {
      return el("div", { class: "contact" },
        el("div", { class: "c-role", text: c.role }),
        has(c.name) && el("div", { class: "c-name", text: c.name }),
        has(c.email) && el("a", { href: "mailto:" + c.email, text: c.email }),
        has(c.phone) && el("div", null, el("a", { href: "tel:" + c.phone.replace(/[^\d+]/g, ""), text: c.phone }))
      );
    })),
    (igUrl || flUrl) && el("div", { class: "film-links", style: "margin-top:14px" },
      igUrl && el("a", { href: igUrl, target: "_blank", rel: "noopener", text: "Instagram @" + L.instagram.replace(/^@/, "") + " ↗" }),
      flUrl && el("a", { href: flUrl, target: "_blank", rel: "noopener", text: "FieldLevel profile ↗" })
    )
  ));

  app.append(el("footer", null,
    has(P.updated) && "Updated " + P.updated,
    el("span", { class: "print-url", text: location.protocol.indexOf("http") === 0 ? location.host + location.pathname.replace(/index\.html$/, "") : "" })
  ));
})();

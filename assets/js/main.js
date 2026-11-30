/* =========================================================
   Ashfield Medical Centre — site behaviour
   Reads window.SITE_CONFIG (assets/js/config.js)
   ========================================================= */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, C);
  }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Config injection ---------- */
  function applyConfig() {
    $all("[data-cfg]").forEach(function (el) {
      var v = get(el.getAttribute("data-cfg"));
      if (typeof v === "string" && v) el.textContent = v;
    });
    $all("[data-cfg-tel]").forEach(function (el) {
      var v = get(el.getAttribute("data-cfg-tel"));
      if (v) el.setAttribute("href", "tel:" + v);
    });
    $all("[data-cfg-mail]").forEach(function (el) {
      var v = get(el.getAttribute("data-cfg-mail"));
      if (v) el.setAttribute("href", "mailto:" + v);
    });
    $all("[data-cfg-link]").forEach(function (el) {
      var v = get(el.getAttribute("data-cfg-link"));
      if (v) el.setAttribute("href", v);
    });
    $all("[data-address]").forEach(function (el) {
      var a = C.address || {};
      el.textContent = [a.street, [a.suburb, a.state, a.postcode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
    });
    $all("[data-map]").forEach(function (el) {
      if (C.mapQuery) el.setAttribute("src", "https://www.google.com/maps?q=" + encodeURIComponent(C.mapQuery) + "&output=embed");
    });
    $all("[data-directions]").forEach(function (el) {
      if (C.mapQuery) el.setAttribute("href", "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(C.mapQuery));
    });
    $all("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    $all("[data-social]").forEach(function (el) {
      var v = get("social." + el.getAttribute("data-social"));
      if (v) { el.setAttribute("href", v); } else { var li = el.closest("li"); (li || el).hidden = true; }
    });
  }

  /* ---------- Hours ---------- */
  function fmt(t) {
    var p = t.split(":"), h = parseInt(p[0], 10), m = p[1];
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m === "00" ? "" : ":" + m) + suffix;
  }
  function toMin(t) { var p = t.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }

  function nowInZone() {
    var tz = C.timeZone || "Australia/Perth";
    try {
      var parts = new Intl.DateTimeFormat("en-AU", { timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      return { day: (o.weekday || "").slice(0, 3).toLowerCase(), minutes: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: DAYS[(d.getDay() + 6) % 7], minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function renderHoursTable(el) {
    var hours = get(el.getAttribute("data-hours") || "hours");
    if (!hours) return;
    var today = nowInZone().day;
    var tbody = document.createElement("tbody");
    DAYS.forEach(function (d) {
      var tr = document.createElement("tr");
      if (d === today) tr.className = "is-today";
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = DAY_NAMES[d] + (d === today ? " (today)" : "");
      var td = document.createElement("td");
      var slots = hours[d] || [];
      td.textContent = slots.length ? slots.map(function (s) { return fmt(s[0]) + " – " + fmt(s[1]); }).join(", ") : "Closed";
      tr.appendChild(th); tr.appendChild(td); tbody.appendChild(tr);
    });
    el.innerHTML = "";
    var cap = document.createElement("caption");
    cap.className = "visually-hidden";
    cap.textContent = "Opening hours";
    el.appendChild(cap);
    el.appendChild(tbody);
  }

  function openStatus(key) {
    var hours = get(key);
    if (!hours) return null;
    var n = nowInZone();
    var slots = hours[n.day] || [];
    for (var i = 0; i < slots.length; i++) {
      if (n.minutes >= toMin(slots[i][0]) && n.minutes < toMin(slots[i][1])) return { open: true, text: "Open now · until " + fmt(slots[i][1]) };
    }
    var idx = DAYS.indexOf(n.day);
    for (var k = 0; k < 8; k++) {
      var d = DAYS[(idx + k) % 7];
      var ds = hours[d] || [];
      for (var j = 0; j < ds.length; j++) {
        if (k === 0 && toMin(ds[j][0]) <= n.minutes) continue;
        var when = k === 0 ? "today" : k === 1 ? "tomorrow" : DAY_NAMES[d];
        return { open: false, text: "Closed · opens " + when + " " + fmt(ds[j][0]) };
      }
    }
    return { open: false, text: "Closed" };
  }

  function renderStatus() {
    $all("[data-open-status]").forEach(function (el) {
      var st = openStatus(el.getAttribute("data-open-status") || "hours");
      if (!st) return;
      el.innerHTML = "";
      var dot = document.createElement("span");
      dot.className = "status-dot " + (st.open ? "open" : "closed");
      dot.setAttribute("aria-hidden", "true");
      el.appendChild(dot);
      el.appendChild(document.createTextNode(st.text));
    });
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    var btn = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1200 && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- HotDoc embed ---------- */
  function initBooking() {
    var holder = document.getElementById("hotdoc-embed");
    var fallback = document.getElementById("hotdoc-fallback");
    if (!holder) return;
    var url = get("hotdoc.embedUrl");
    if (url) {
      var f = document.createElement("iframe");
      f.src = url;
      f.title = "Book an appointment with HotDoc";
      f.loading = "lazy";
      f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      holder.appendChild(f);
      holder.hidden = false;
      if (fallback) fallback.hidden = true;
    }
  }

  /* ---------- Services search & section highlight ---------- */
  function initServiceSearch() {
    var input = document.getElementById("service-filter");
    if (!input) return;
    var status = document.getElementById("service-filter-status");
    var groups = $all(".service-group");
    var timer;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = input.value.trim().toLowerCase();
        var shown = 0;
        groups.forEach(function (g) {
          var groupHit = 0;
          var titleMatch = q && (g.getAttribute("data-group-name") || "").toLowerCase().indexOf(q) !== -1;
          $all(".service-item", g).forEach(function (it) {
            var hit = !q || titleMatch || it.textContent.toLowerCase().indexOf(q) !== -1;
            it.hidden = !hit;
            if (hit) groupHit++;
          });
          g.hidden = groupHit === 0;
          shown += groupHit;
        });
        if (status) status.textContent = q ? (shown ? shown + " service" + (shown === 1 ? "" : "s") + " match \u201C" + input.value.trim() + "\u201D" : "No services match. Try another word or call reception.") : "";
      }, 120);
    });
  }

  function initSectionNav() {
    var links = $all(".services-nav a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
          var a = map[en.target.id];
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }

  /* ---------- Structured data (schema.org) ---------- */
  function injectSchema() {
    if (!document.body.hasAttribute("data-schema")) return;
    var a = C.address || {};
    var spec = [];
    DAYS.forEach(function (d) {
      (C.hours && C.hours[d] || []).forEach(function (s) {
        spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: DAY_NAMES[d], opens: s[0], closes: s[1] });
      });
    });
    var data = {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      name: C.clinicName,
      url: C.siteUrl,
      telephone: C.phoneHref,
      email: C.email,
      logo: (C.siteUrl || "") + "assets/img/logo.svg",
      image: (C.siteUrl || "") + "assets/img/og-image.jpg",
      address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.suburb, addressRegion: a.state, postalCode: a.postcode, addressCountry: a.country },
      openingHoursSpecification: spec,
      medicalSpecialty: ["PrimaryCare"],
      isAcceptingNewPatients: true
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }
  
  /* ---------- Hide team cards that still have placeholder names ---------- */
  function hidePlaceholderCards() {
    $all(".person").forEach(function (card) {
      var name = card.querySelector("h3");
      if (name && name.textContent.indexOf("[Name]") !== -1) card.hidden = true;
    });
    $all(".team-grid").forEach(function (grid) {
      var anyVisible = $all(".person", grid).some(function (c) { return !c.hidden; });
      if (!anyVisible) {
        var section = grid.closest("section");
        if (section) section.hidden = true;
      }
    });
  }
  
  /* ---------- Online store FAB (shows once the store button scrolls under the header) ---------- */
  function initStoreFab() {
    var fab = document.getElementById("store-fab");
    var target = document.getElementById("store-btn");
    if (!fab) return;
    if (!target) { fab.classList.add("is-visible"); return; }
    var header = document.querySelector(".site-header");
    var ticking = false;
    function update() {
      ticking = false;
      var headerBottom = header ? header.getBoundingClientRect().bottom : 0;
      var hidden = target.getBoundingClientRect().bottom <= headerBottom;
      fab.classList.toggle("is-visible", hidden);
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pageshow", update);
    update();
  }
  
    /* ---------- Static cards: staggered reveal on scroll ---------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var items = $all(".steps li, .service-item, .person, article.card, div.card");
    if (!items.length) return;
    items.forEach(function (el) {
      var siblings = $all(":scope > *", el.parentNode);
      var index = Math.min(siblings.indexOf(el), 5);
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", (index * 90) + "ms");
    });
    document.documentElement.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-revealed"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }
  
  function init() {
    applyConfig();
    hidePlaceholderCards();
    $all("[data-hours]").forEach(renderHoursTable);
    renderStatus();
    setInterval(renderStatus, 60000);
    initNav();
    initBooking();
    initReveal();
    initStoreFab();
    initServiceSearch();
    initSectionNav();
    injectSchema();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

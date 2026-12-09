/* NYSAF 2027 Annual Meeting app — logic.
   Plain JavaScript, no build step. Content lives in data.js, maps in map.js. */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const view = $("#view");
  const TZ = EVENT.timeZone;
  const KEY = "nysaf27.";

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch {} }
  };

  // "Now" can be overridden (About > Preview a time) to demo the day-of experience.
  function now() {
    const q = new URLSearchParams(location.search).get("now");
    const p = q || store.get("previewNow", null);
    const d = p ? new Date(p) : new Date();
    return isNaN(d) ? new Date() : d;
  }
  const fmtTime = (d) => new Date(d).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ });
  const fmtDayLong = (d) => new Date(d).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", timeZone: TZ });
  const dayKey = (d) => new Date(d).toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
  const timeRange = (s) => s.allDay ? s.dateLabel : `${fmtTime(s.start)} – ${fmtTime(s.end)}`;
  const mapsLink = (q) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);

  const roomName = (id) => (ROOMS[id] ? ROOMS[id].name : id);
  function roomLabel(s) {
    if (!s.room || !s.room.length) return s.note && /room/i.test(s.note) ? "Room TBA" : "";
    return s.room.map(roomName).join(" · ");
  }
  const isLive = (s, t = now()) => !s.allDay && new Date(s.start) <= t && t < new Date(s.end);

  const starred = new Set(store.get("starred", []));
  function toggleStar(id) {
    starred.has(id) ? starred.delete(id) : starred.add(id);
    store.set("starred", [...starred]);
    $$(`[data-star="${id}"]`).forEach((b) => { b.classList.toggle("on", starred.has(id)); b.setAttribute("aria-pressed", starred.has(id)); });
  }

  function phase(t = now()) {
    if (t < new Date(EVENT.start)) return "before";
    if (t > new Date(EVENT.end)) return "after";
    return "during";
  }

  function countdownParts(target) {
    let ms = Math.max(0, new Date(target) - now());
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4);
    return { d, h, m };
  }

  /* ---------------- calendar (.ics) ---------------- */
  function icsDate(d) { return new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function downloadIcs(items, filename) {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NYSAF 2027 App//EN", "CALSCALE:GREGORIAN"];
    items.forEach((s) => {
      const loc = (s.room || []).map((r) => ROOMS[r]?.address || roomName(r) + ", Saratoga Hilton").join("; ");
      lines.push("BEGIN:VEVENT",
        "UID:" + s.id + "@nysaf2027-app",
        "DTSTAMP:" + icsDate(new Date()),
        "DTSTART:" + icsDate(s.start),
        "DTEND:" + icsDate(s.end),
        "SUMMARY:" + icsText(s.title),
        "LOCATION:" + icsText(loc),
        "DESCRIPTION:" + icsText((s.summary || "") + "\\n" + EVENT.name),
        "BEGIN:VALARM", "TRIGGER:-PT15M", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(s.title), "END:VALARM",
        "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function icsText(t) { return String(t).replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n"); }

  /* ---------------- shared bits ---------------- */
  function sessionRow(s, opts = {}) {
    const type = TYPES[s.type] || {};
    const live = isLive(s);
    const sub = [opts.showDay ? EVENT.days.find((d) => d.id === s.day)?.label : null, timeRange(s), roomLabel(s)].filter(Boolean).join(" · ");
    return `<div class="session ${live ? "now" : ""}" style="--type:${type.color}" data-session="${s.id}">
      <div class="body">
        <div class="t">${esc(s.title)}</div>
        <div class="sub">${live ? '<span class="tag live">Now</span>' : ""}${s.fee ? '<span class="tag fee">Extra fee</span>' : ""}${esc(sub)}</div>
      </div>
      ${s.allDay ? "" : `<button class="star ${starred.has(s.id) ? "on" : ""}" data-star="${s.id}" aria-label="Add to My Schedule" aria-pressed="${starred.has(s.id)}">&#9733;</button>`}
    </div>`;
  }

  function sponsorCard() {
    return `<div class="card sponsor-card tap" data-go="#more/santoros">
      <img src="img/santoros-logo-trees.png" alt="Santoro's Logging logo">
      <div><div class="k">App sponsor</div><div class="v">${esc(SANTOROS.tagline)}</div>
      <div class="small muted">Santoro's Logging · ${esc(SANTOROS.websiteLabel)}</div></div>
    </div>`;
  }

  /* ---------------- HOME ---------------- */
  function renderHome() {
    setTitle(EVENT.short, "Saratoga Springs · Feb 3–5");
    const t = now();
    const ph = phase(t);
    let status = "";
    if (ph === "before") {
      const c = countdownParts(EVENT.start);
      status = `<span class="big">${c.d}</span><span>day${c.d === 1 ? "" : "s"}, ${c.h} hr until registration opens</span>`;
    } else if (ph === "during") {
      status = `<span class="big">Today</span><span>${fmtDayLong(t)}</span>`;
    } else {
      status = `<span>Thanks for joining us. See you in 2028!</span>`;
    }

    // What to show under "Up next"
    const timed = SESSIONS.filter((s) => !s.allDay).sort((a, b) => new Date(a.start) - new Date(b.start));
    let upTitle = "Up next", upList = [];
    if (ph === "before") { upTitle = "First up · Wednesday"; upList = timed.filter((s) => s.day === "wed").slice(0, 4); }
    else if (ph === "during") {
      const live = timed.filter((s) => isLive(s, t));
      const next = timed.filter((s) => new Date(s.start) > t);
      const nextStart = next.length ? next[0].start : null;
      const nextSlot = next.filter((s) => s.start === nextStart);
      upTitle = live.length ? "Happening now & next" : "Up next";
      upList = [...live, ...nextSlot].slice(0, 6);
    }

    const mine = timed.filter((s) => starred.has(s.id) && new Date(s.end) > t).slice(0, 3);

    view.innerHTML = `
      <div class="hero">
        ${treesSvg()}
        <div class="meta">${esc(EVENT.dates)}</div>
        <h1>${esc(EVENT.name)}</h1>
        <div class="theme">${esc(EVENT.theme)}</div>
        <div class="meta">${esc(EVENT.venue)}</div>
        <div class="status">${status}</div>
      </div>

      <div id="wx-alert"></div>
      <div class="card" id="wx-card" data-go="#more/weather" style="cursor:pointer"><div class="muted small">Loading weather…</div></div>

      ${ANNOUNCEMENTS.length ? `<h2>Announcements</h2><div class="card announce">${ANNOUNCEMENTS.map((a) => `<p>${esc(a.text)}</p>`).join("")}</div>` : ""}

      ${upList.length ? `<h2>${upTitle}</h2>${upList.map((s) => sessionRow(s)).join("")}` : ""}

      ${mine.length ? `<h2>My schedule</h2>${mine.map((s) => sessionRow(s, { showDay: true })).join("")}` : ""}

      <h2>Quick links</h2>
      <div class="quick">
        <a href="#more/auction"><span>&#128176;</span>Silent Auction</a>
        <a href="#more/caucus"><span>&#127794;</span>Chapter Caucuses</a>
        <a href="#more/fieldtrips"><span>&#129406;</span>Field Trips</a>
        <a href="#more/getting-here"><span>&#128663;</span>Getting Here</a>
      </div>

      ${sponsorCard()}
    `;
    renderWeatherCard();
  }

  function treesSvg() {
    return `<svg class="trees" viewBox="0 0 120 80" aria-hidden="true"><g fill="#fff">
      <polygon points="20,80 35,30 50,80"/><polygon points="45,80 62,12 79,80"/><polygon points="72,80 88,34 104,80"/><polygon points="95,80 108,46 120,80"/></g></svg>`;
  }

  /* ---------------- SCHEDULE ---------------- */
  const schedState = { day: null, mine: false, type: "all" };
  function defaultDay() {
    const k = dayKey(now());
    const d = EVENT.days.find((x) => x.date === k);
    return d ? d.id : "wed";
  }
  function renderSchedule() {
    setTitle("Schedule", "All times Eastern");
    if (!schedState.day) schedState.day = defaultDay();
    const types = ["all", ...Object.keys(TYPES).filter((k) => SESSIONS.some((s) => s.type === k))];
    let items = SESSIONS.filter((s) => s.day === schedState.day);
    if (schedState.mine) items = items.filter((s) => starred.has(s.id));
    if (schedState.type !== "all") items = items.filter((s) => s.type === schedState.type);
    items.sort((a, b) => (a.allDay ? -1 : b.allDay ? 1 : new Date(a.start) - new Date(b.start)));

    let html = `<div class="seg" role="tablist">${EVENT.days.map((d) => `<button class="${d.id === schedState.day ? "on" : ""}" data-day="${d.id}">${d.label} · Feb ${Number(d.date.slice(-2))}</button>`).join("")}</div>
      <div class="seg"><button class="${!schedState.mine ? "on" : ""}" data-mine="0">Full schedule</button><button class="${schedState.mine ? "on" : ""}" data-mine="1">&#9733; My schedule (${starred.size})</button></div>
      <div class="chips">${types.map((k) => `<button class="chip ${schedState.type === k ? "on" : ""}" data-type="${k}">${k === "all" ? "All" : TYPES[k].label}</button>`).join("")}</div>`;

    if (!items.length) {
      html += `<div class="empty">${schedState.mine ? "Tap the &#9733; on any session to add it to your schedule." : "Nothing in this category today."}</div>`;
    } else {
      let last = null;
      items.forEach((s) => {
        const g = s.allDay ? "Multi-day" : fmtTime(s.start);
        if (g !== last) { html += `<div class="time-group">${g}</div>`; last = g; }
        html += sessionRow(s);
      });
      if (schedState.mine) {
        const all = SESSIONS.filter((s) => starred.has(s.id));
        html += `<button class="btn secondary block" id="ics-mine">&#128197; Add my ${all.length} sessions to my calendar</button>`;
      }
    }
    view.innerHTML = html;

    $$("[data-day]").forEach((b) => b.onclick = () => { schedState.day = b.dataset.day; renderSchedule(); });
    $$("[data-mine]").forEach((b) => b.onclick = () => { schedState.mine = b.dataset.mine === "1"; renderSchedule(); });
    $$("[data-type]").forEach((b) => b.onclick = () => { schedState.type = b.dataset.type; renderSchedule(); });
    const im = $("#ics-mine");
    if (im) im.onclick = () => downloadIcs(SESSIONS.filter((s) => starred.has(s.id) && !s.allDay), "my-nysaf-2027.ics");
  }

  /* ---------------- SESSION SHEET ---------------- */
  function openSession(id) {
    const s = SESSIONS.find((x) => x.id === id);
    if (!s) return;
    const type = TYPES[s.type] || {};
    const day = EVENT.days.find((d) => d.id === s.day);
    const rooms = (s.room || []).filter((r) => ROOMS[r]);
    const roomHtml = rooms.map((r) => {
      const R = ROOMS[r];
      if (R.level === "offsite") return `<div><b>${esc(R.name)}</b><br><span class="small muted">${esc(R.address)}</span><br><a href="${mapsLink(R.address)}" target="_blank" rel="noopener">Directions &#8599;</a></div>`;
      if (R.level === "tbd") return `<div><b>${esc(R.name)}</b>${R.note ? `<br><span class="small muted">${esc(R.note)}</span>` : ""}</div>`;
      return `<div><a href="#map?room=${r}" data-close>${esc(R.name)}</a> <span class="small muted">· ${R.level === "cc" ? "City Center, upper level" : "Hotel, lower level"}</span></div>`;
    }).join("");

    openSheet(`
      <span class="tag" style="background:${type.color};color:#fff">${esc(type.label || "")}</span>${s.fee ? '<span class="tag fee">Extra fee · separate registration</span>' : ""}
      <h2>${esc(s.title)}</h2>
      <div class="kv"><span class="k">&#128339;</span><div>${esc(s.allDay ? s.dateLabel : day.long)}<br><b>${esc(timeRange(s))}</b>${isLive(s) ? ' <span class="tag live">Happening now</span>' : ""}</div></div>
      ${roomHtml ? `<div class="kv"><span class="k">&#128205;</span><div>${roomHtml}</div></div>` : ""}
      ${s.sponsor ? `<div class="kv"><span class="k">&#11088;</span><div class="muted">Sponsored by: ${esc(s.sponsor)}</div></div>` : ""}
      ${s.summary ? `<p>${esc(s.summary)}</p>` : ""}
      ${s.speakers && s.speakers.length ? `<h3 style="margin-top:14px">${s.speakers.length > 1 ? "Speakers" : "Speaker"}</h3>${s.speakers.map((p) => `<div class="speaker"><b>${esc(p.name)}</b><span>${esc(p.org)}</span></div>`).join("")}` : ""}
      ${s.links ? `<p>${s.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} &#8599;</a>`).join("<br>")}</p>` : ""}
      ${s.note ? `<div class="note">${esc(s.note)}</div>` : ""}
      ${s.allDay ? "" : `<div class="btn-row">
        <button class="btn ${starred.has(s.id) ? "gold" : ""}" id="sheet-star">${starred.has(s.id) ? "&#9733; In My Schedule" : "&#9734; Add to My Schedule"}</button>
        <button class="btn secondary" id="sheet-ics">&#128197; Add to calendar</button>
      </div>`}
    `);
    const st = $("#sheet-star");
    if (st) st.onclick = () => { toggleStar(s.id); openSession(s.id); if (currentRoute().name === "schedule") renderSchedule(); };
    const ic = $("#sheet-ics");
    if (ic) ic.onclick = () => downloadIcs([s], `nysaf-${s.id}.ics`);
  }

  /* ---------------- MAP ---------------- */
  const mapState = { level: "hotel", zoom: 1, sel: null };
  function renderMap(params) {
    setTitle("Venue Map", "Saratoga Hilton & City Center");
    if (params.room && ROOMS[params.room]) {
      mapState.sel = params.room;
      if (ROOMS[params.room].level === "cc") mapState.level = "cc";
      if (ROOMS[params.room].level === "hotel") mapState.level = "hotel";
    }
    const svg = mapState.level === "cc" ? MAPS.cityCenterUpper : MAPS.hotelLower;
    const usedRooms = Object.keys(ROOMS).filter((r) => ["hotel", "cc"].includes(ROOMS[r].level) && SESSIONS.some((s) => (s.room || []).includes(r)));
    const tbdRooms = Object.keys(ROOMS).filter((r) => ROOMS[r].level === "tbd" && r !== "tbd");

    view.innerHTML = `
      <div class="seg">
        <button class="${mapState.level === "hotel" ? "on" : ""}" data-level="hotel">Hotel · Lower Level</button>
        <button class="${mapState.level === "cc" ? "on" : ""}" data-level="cc">City Center · Upper</button>
      </div>
      <div class="sponsor-credit">Map courtesy of <a href="#more/santoros">Santoro's Logging</a></div>
      <div class="map-wrap" id="map-wrap"><div id="map-inner" style="width:${mapState.zoom * 100}%">${svg}</div></div>
      <div class="map-tools">
        <div class="legend"><span><i style="background:#E3D9BF"></i>Hotel rooms</span><span><i style="background:#A9B8A6"></i>City Center</span><span><i style="background:#B8862F"></i>Selected</span></div>
        <div class="zoom"><button data-zoom="-1" aria-label="Zoom out">&minus;</button><button data-zoom="1" aria-label="Zoom in">+</button></div>
      </div>
      <p class="small muted" style="margin:4px 2px 0">${mapState.level === "cc"
        ? "General sessions are in Meeting Rooms 2A & 2B on the City Center's upper level. Tap a room to see what's there."
        : "Tap a room to see what's there. General sessions are upstairs in the City Center (switch tabs above)."}</p>

      <h2>Find a room</h2>
      <div class="list">${usedRooms.sort((a, b) => roomName(a).localeCompare(roomName(b))).map((r) => `
        <button class="row" data-room-row="${r}"><span class="ico">${ROOMS[r].level === "cc" ? "&#9650;" : "&#9632;"}</span><span class="lbl">${esc(roomName(r))}<br><span class="small muted">${ROOMS[r].level === "cc" ? "City Center · upper level" : "Hotel · lower level"}</span></span><span class="chev">&#8250;</span></button>`).join("")}
      </div>
      <h2>Not on the floor plan yet</h2>
      <div class="list">${tbdRooms.map((r) => `<button class="row" data-room-row="${r}"><span class="ico">?</span><span class="lbl">${esc(roomName(r))}<br><span class="small muted">Location to be confirmed</span></span><span class="chev">&#8250;</span></button>`).join("")}</div>
    `;

    $$("[data-level]").forEach((b) => b.onclick = () => { mapState.level = b.dataset.level; renderMap({}); });
    $$("[data-zoom]").forEach((b) => b.onclick = () => {
      mapState.zoom = Math.min(3, Math.max(1, mapState.zoom + Number(b.dataset.zoom) * 0.5));
      $("#map-inner").style.width = mapState.zoom * 100 + "%";
    });
    $$("#map-inner [data-room]").forEach((el) => {
      const r = el.dataset.room;
      if (SESSIONS.some((s) => (s.room || []).includes(r))) el.classList.add("used");
      el.addEventListener("click", () => selectRoom(r, true));
    });
    $$("[data-room-row]").forEach((b) => b.onclick = () => {
      const r = b.dataset.roomRow;
      const lvl = ROOMS[r].level;
      if ((lvl === "hotel" || lvl === "cc") && lvl !== mapState.level) { mapState.level = lvl; mapState.sel = r; renderMap({}); }
      selectRoom(r, true);
    });
    if (mapState.sel) selectRoom(mapState.sel, !!params.room);
  }

  function selectRoom(r, openDetails) {
    mapState.sel = r;
    $$("#map-inner [data-room]").forEach((el) => el.classList.toggle("sel", el.dataset.room === r));
    const el = $(`#map-inner [data-room="${r}"]`);
    if (el && el.scrollIntoView) {
      const wrap = $("#map-wrap");
      const br = el.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      wrap.scrollBy({ left: br.left - wr.left - wr.width / 2 + br.width / 2, top: br.top - wr.top - wr.height / 2 + br.height / 2, behavior: "smooth" });
    }
    if (openDetails) openRoom(r);
  }

  function openRoom(r) {
    const R = ROOMS[r];
    const list = SESSIONS.filter((s) => (s.room || []).includes(r)).sort((a, b) => new Date(a.start) - new Date(b.start));
    let html = `<h2>${esc(R.name)}</h2><div class="muted small">${R.level === "cc" ? "Saratoga Springs City Center · upper level" : R.level === "hotel" ? "Saratoga Hilton · lower level" : "Location to be confirmed"}</div>`;
    if (R.note) html += `<div class="note">${esc(R.note)}</div>`;
    if (!list.length) html += `<p class="muted">No sessions scheduled here.</p>`;
    EVENT.days.forEach((d) => {
      const ds = list.filter((s) => s.day === d.id && !s.allDay);
      if (ds.length) html += `<div class="time-group">${d.long}</div>${ds.map((s) => sessionRow(s)).join("")}`;
    });
    openSheet(html);
  }

  /* ---------------- NEARBY ---------------- */
  const nearState = { cat: "all" };
  function renderNearby() {
    setTitle("Nearby", "Downtown Saratoga Springs");
    const cats = [["all", "All"], ["food", "Food"], ["bar", "Bars"], ["coffee", "Coffee"]];
    const items = PLACES.filter((p) => nearState.cat === "all" || p.cat === nearState.cat).sort((a, b) => a.walk - b.walk);
    view.innerHTML = `
      <div class="draft-banner">Draft list: names, hours and walk times will be checked before the meeting. Winter hours vary, so call ahead.</div>
      <div class="chips">${cats.map(([k, l]) => `<button class="chip ${nearState.cat === k ? "on" : ""}" data-cat="${k}">${l}</button>`).join("")}</div>
      ${items.map((p) => `
        <div class="card place">
          <div class="row1"><h3>${esc(p.name)}</h3><span class="walk">${p.walk === 0 ? "In the hotel" : `&#128694; ~${p.walk} min`}</span></div>
          <span class="tag">${p.cat === "bar" ? "Bar" : p.cat === "coffee" ? "Coffee" : "Food"}</span>
          <p>${esc(p.blurb)}</p>
          <div class="addr">${esc(p.address)}</div>
          ${p.noDirections ? "" : `<div class="actions"><a class="btn secondary" href="${mapsLink(p.name + ", " + p.address)}" target="_blank" rel="noopener">Directions &#8599;</a>${p.phone ? `<a class="btn secondary" href="tel:${p.phone}">Call</a>` : ""}</div>`}
        </div>`).join("")}
      <p class="small muted" style="text-align:center">Walk times are from the Saratoga Hilton (534 Broadway).</p>
    `;
    $$("[data-cat]").forEach((b) => b.onclick = () => { nearState.cat = b.dataset.cat; renderNearby(); });
  }

  /* ---------------- MORE ---------------- */
  const MORE_ITEMS = [
    ["auction", "&#128176;", "Silent Auction & Raffle"],
    ["speakers", "&#127908;", "Speakers"],
    ["fieldtrips", "&#129406;", "Field Trips"],
    ["caucus", "&#127794;", "Chapter Caucuses"],
    ["weather", "&#9925;", "Weather"],
    ["getting-here", "&#128663;", "Getting Here & Parking"],
    ["safety", "&#9877;", "Safety & Info"],
    ["resources", "&#128279;", "Resources & Links"],
    ["santoros", "&#127794;", "Santoro's Logging"],
    ["about", "&#9432;", "About this app"]
  ];
  function renderMore() {
    setTitle("More", EVENT.name);
    view.innerHTML = `<div class="list">${MORE_ITEMS.map(([k, i, l]) => `<a href="#more/${k}"><span class="ico">${i}</span><span class="lbl">${l}</span><span class="chev">&#8250;</span></a>`).join("")}</div>`;
  }

  const PAGES = {
    auction() {
      setTitle("Silent Auction & Raffle", "Winners Circle");
      const c = countdownParts(EVENT.auctionFinalBids);
      const closed = now() >= new Date(EVENT.auctionFinalBids);
      const items = SESSIONS.filter((s) => s.type === "auction");
      return `
        <div class="card" style="text-align:center">
          <div class="muted small">Final bids due Friday, Feb 5 at 10:30 AM</div>
          <div class="countdown">${closed ? "Bidding closed" : `${c.d}d ${c.h}h ${c.m}m`}</div>
          <button class="btn gold" id="auction-ics">&#9200; Remind me before final bids</button>
        </div>
        <h2>Hours</h2>${items.map((s) => sessionRow(s, { showDay: true })).join("")}
        <div class="note">Location: Winners Circle. It isn't shown on the hotel floor plan yet; directions will be added once confirmed. Proceeds and item list: TODO from NYSAF.</div>`;
    },
    speakers() {
      setTitle("Speakers", "");
      const map = new Map();
      SESSIONS.forEach((s) => (s.speakers || []).forEach((p) => {
        if (/staff$/i.test(p.name)) return;
        const k = p.name;
        if (!map.has(k)) map.set(k, { ...p, sessions: [] });
        map.get(k).sessions.push(s);
      }));
      const last = (n) => n.replace(/^Dr\.\s*/, "").replace(/,.*$/, "").trim().split(" ").pop();
      const people = [...map.values()].sort((a, b) => last(a.name).localeCompare(last(b.name)));
      return `<div class="list">${people.map((p) => `
        <button class="row" data-session="${p.sessions[0].id}"><span class="lbl"><b>${esc(p.name)}</b><br><span class="small muted">${esc(p.org)}</span><br><span class="small">${p.sessions.map((s) => esc(s.title)).join("<br>")}</span></span><span class="chev">&#8250;</span></button>`).join("")}</div>`;
    },
    fieldtrips() {
      setTitle("Field Trips", "Friday, Feb 5 · extra fee");
      return SESSIONS.filter((s) => s.type === "fieldtrip").map((s) => {
        const R = ROOMS[s.room[0]];
        return `<div class="card">
          <span class="tag fee">Extra fee · separate registration</span>
          <h3 style="margin-top:6px">${esc(s.title)}</h3>
          <div class="muted small">${timeRange(s)} · ${esc(R.address)}</div>
          <p>${esc(s.summary)}</p>
          ${s.note ? `<div class="note">${esc(s.note)}</div>` : ""}
          <div class="fri-wx small muted" style="margin-top:8px"></div>
          <div class="btn-row"><a class="btn" href="${mapsLink(R.address)}" target="_blank" rel="noopener">Directions &#8599;</a><button class="btn secondary" data-session="${s.id}">Details</button></div>
        </div>`;
      }).join("");
    },
    caucus() {
      setTitle("Chapter Caucuses", "Friday, Feb 5 · 8:30–8:50 AM");
      const saved = store.get("chapter", "");
      return `<div class="card">
        <label for="chapter" class="small muted">Pick your chapter</label>
        <select id="chapter"><option value="">Select…</option>${CAUCUSES.map((c, i) => `<option value="${i}" ${String(i) === String(saved) ? "selected" : ""}>${esc(c.chapter)}</option>`).join("")}</select>
        <div id="caucus-result" style="margin-top:12px"></div>
      </div>
      <h2>All chapters</h2>
      <div class="list">${CAUCUSES.map((c) => `<a href="#map?room=${c.room}"><span class="lbl">${esc(c.chapter)}<br><span class="small muted">${esc(roomName(c.room))}</span></span><span class="chev">&#8250;</span></a>`).join("")}</div>`;
    },
    weather() {
      setTitle("Weather", "Saratoga Springs, NY");
      return `<div id="wx-alert"></div><div class="card" id="wx-card"><div class="muted small">Loading weather…</div></div><div id="wx-full"></div>`;
    },
    "getting-here"() {
      setTitle("Getting Here", "");
      return `<div class="card">
          <h3>Saratoga Hilton</h3>
          <div>${esc(EVENT.address)}</div>
          <div class="muted small">Connected to the Saratoga Springs City Center</div>
          <div class="btn-row"><a class="btn" href="${mapsLink(EVENT.address)}" target="_blank" rel="noopener">Directions &#8599;</a></div>
        </div>
        <div class="card"><h3>Entrances</h3>
          <p class="small">Main Entrance (by the Saratoga Ballroom), Broadway Entrance (by the front desk), and the City Center Lower Entry on Ellsworth Jones Place.</p></div>
        <div class="card"><h3>Parking</h3><p class="small muted">TODO: parking locations and rates from the hotel / NYSAF.</p></div>
        <div class="card"><h3>Winter driving</h3><p class="small">Early February in Saratoga can bring snow and ice. Check the forecast and road conditions before you leave.</p>
          <a href="https://511ny.org/" target="_blank" rel="noopener">511NY road conditions &#8599;</a></div>`;
    },
    safety() {
      setTitle("Safety & Info", "");
      return `<div class="card"><h3>Emergency</h3><a class="btn block" href="tel:911">Call 911</a></div>
        <div class="card"><h3>Nearest hospital</h3><div>${esc(SAFETY.hospital.name)}</div><div class="small muted">${esc(SAFETY.hospital.address)}</div>
          <div class="btn-row"><a class="btn secondary" href="${mapsLink(SAFETY.hospital.address)}" target="_blank" rel="noopener">Directions &#8599;</a></div></div>
        <div class="card"><h3>Front desk</h3><p class="small">${esc(SAFETY.frontDesk)}</p></div>
        <div class="card"><h3>Wi-Fi</h3><p class="small muted">${esc(SAFETY.wifi)}</p></div>
        <div class="card"><h3>Lost & found</h3><p class="small muted">${esc(SAFETY.lostFound)}</p></div>`;
    },
    resources() {
      setTitle("Resources & Links", "");
      return `<div class="list">${RESOURCES.map((r) => `<a href="${r.url}" target="_blank" rel="noopener"><span class="lbl">${esc(r.label)}</span><span class="chev">&#8599;</span></a>`).join("")}</div>`;
    },
    santoros() {
      setTitle("Santoro's Logging", "App sponsor");
      const rows = [];
      if (SANTOROS.phone) rows.push(`<a class="btn" href="tel:${SANTOROS.phone.replace(/[^\d+]/g, "")}">&#128222; ${esc(SANTOROS.phone)}</a>`);
      if (SANTOROS.email) rows.push(`<a class="btn secondary" href="mailto:${esc(SANTOROS.email)}">&#9993; Email us</a>`);
      return `<div class="card santoros-page">
          <img src="img/santoros-logo-s.png" alt="Santoro's Logging">
          <div class="tagline">${esc(SANTOROS.tagline)}</div>
          <p>${esc(SANTOROS.about)}</p>
          <a class="btn block" href="${SANTOROS.website}" target="_blank" rel="noopener">Visit ${esc(SANTOROS.websiteLabel)} &#8599;</a>
          ${rows.length ? `<div class="btn-row">${rows.join("")}</div>` : `<p class="small muted" style="text-align:center">Phone and email coming soon.</p>`}
        </div>`;
    },
    about() {
      setTitle("About this app", "");
      const p = store.get("previewNow", "");
      return `<div class="card">
          <h3>${esc(EVENT.name)}</h3>
          <p class="small">Companion app for attendees, brought to you by Santoro's Logging. Schedule and rooms follow the NYSAF agenda; check announcements for changes.</p>
          <p class="small muted">Draft version 0.1 · works offline once opened.</p>
        </div>
        <div class="card"><h3>Add to your home screen</h3>
          <p class="small"><b>iPhone:</b> tap Share, then <i>Add to Home Screen</i>.<br><b>Android:</b> tap the &#8942; menu, then <i>Install app</i> or <i>Add to Home screen</i>.</p></div>
        <div class="card"><h3>Preview a time (for testing)</h3>
          <p class="small muted">See what the app looks like during the meeting.</p>
          <input type="datetime-local" id="preview-time" value="${p ? p.slice(0, 16) : ""}" min="2027-02-01T00:00" max="2027-02-06T23:59">
          <div class="btn-row"><button class="btn secondary" id="preview-set">Preview</button><button class="btn secondary" id="preview-clear">Use real time</button></div>
          ${p ? `<p class="small" style="color:#9A6A1F">Previewing ${esc(new Date(p).toLocaleString("en-US", { timeZone: TZ }))}</p>` : ""}
        </div>`;
    }
  };

  function afterPage(name) {
    if (name === "auction") {
      const b = $("#auction-ics");
      if (b) b.onclick = () => downloadIcs([{ id: "auction-final", title: "Silent auction: final bids due 10:30 AM", start: "2027-02-05T10:00:00-05:00", end: "2027-02-05T10:30:00-05:00", room: ["winners-circle"], summary: "Final bids are due at 10:30 AM in Winners Circle." }], "nysaf-auction-reminder.ics");
    }
    if (name === "caucus") {
      const sel = $("#chapter"), out = $("#caucus-result");
      const show = () => {
        store.set("chapter", sel.value);
        if (sel.value === "") { out.innerHTML = ""; return; }
        const c = CAUCUSES[Number(sel.value)];
        out.innerHTML = `<div class="muted small">Your caucus room</div><div style="font-size:1.3rem;font-weight:800;color:var(--forest)">${esc(roomName(c.room))}</div><a class="btn secondary" style="margin-top:8px" href="#map?room=${c.room}">Show on map</a>`;
      };
      sel.onchange = show; show();
    }
    if (name === "weather") renderWeatherCard(true);
    if (name === "fieldtrips") renderFieldTripWeather();
    if (name === "about") {
      $("#preview-set").onclick = () => {
        const v = $("#preview-time").value;
        if (v) { store.set("previewNow", v + ":00-05:00"); route(); }
      };
      $("#preview-clear").onclick = () => { store.set("previewNow", ""); route(); };
    }
  }

  /* ---------------- WEATHER (National Weather Service, free) ---------------- */
  const WX_TTL = 30 * 60 * 1000;
  async function getWeather() {
    const cached = store.get("wx", null);
    if (cached && Date.now() - cached.fetched < WX_TTL) return cached;
    try {
      const pt = await fetch(`https://api.weather.gov/points/${EVENT.lat},${EVENT.lon}`).then((r) => { if (!r.ok) throw 0; return r.json(); });
      const [fc, hr, al] = await Promise.all([
        fetch(pt.properties.forecast).then((r) => r.json()),
        fetch(pt.properties.forecastHourly).then((r) => r.json()),
        fetch(`https://api.weather.gov/alerts/active?point=${EVENT.lat},${EVENT.lon}`).then((r) => r.json()).catch(() => ({ features: [] }))
      ]);
      const h0 = hr.properties.periods[0];
      const data = {
        fetched: Date.now(),
        current: { temp: h0.temperature, unit: h0.temperatureUnit, text: h0.shortForecast, wind: `${h0.windSpeed} ${h0.windDirection}` },
        periods: fc.properties.periods.map((p) => ({ name: p.name, start: p.startTime, isDay: p.isDaytime, temp: p.temperature, text: p.shortForecast, detail: p.detailedForecast })),
        alerts: (al.features || []).map((f) => ({ event: f.properties.event, headline: f.properties.headline }))
      };
      store.set("wx", data);
      return data;
    } catch (e) {
      return cached ? { ...cached, stale: true } : null;
    }
  }

  async function renderWeatherCard(full) {
    const card = $("#wx-card");
    if (!card) return;
    const w = await getWeather();
    if (!$("#wx-card")) return; // navigated away
    if (!w) { card.innerHTML = `<div class="muted small">Weather unavailable offline. It will load when you're connected.</div>`; return; }
    const today = w.periods.filter((p) => p.isDay).slice(0, 3);
    const tonight = w.periods.find((p) => !p.isDay);
    const hi = w.periods[0]?.isDay ? w.periods[0].temp : null;
    card.innerHTML = `
      <div class="weather">
        <div class="temp">${w.current.temp}°</div>
        <div class="desc"><b>${esc(w.current.text)}</b><br>
          <span class="small muted">${hi != null ? `High ${hi}° · ` : ""}${tonight ? `Low ${tonight.temp}° · ` : ""}Wind ${esc(w.current.wind)}</span></div>
      </div>
      <div class="wx-days">${today.map((p) => `<div>${esc(p.name.replace("This Afternoon", "Today"))}<b>${p.temp}°</b>${esc(shortText(p.text))}</div>`).join("")}</div>
      <div class="credit">Saratoga Springs · ${w.stale ? "saved " : "updated "}${new Date(w.fetched).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} · National Weather Service${full ? "" : " · Weather brought to you by Santoro's Logging"}</div>`;
    const alertBox = $("#wx-alert");
    if (alertBox) alertBox.innerHTML = (w.alerts || []).slice(0, 2).map((a) => `<div class="alert">&#9888;&#65039; <b>${esc(a.event)}</b><br>${esc(a.headline || "")}</div>`).join("");
    const fullBox = $("#wx-full");
    if (full && fullBox) fullBox.innerHTML = `<h2>7-day forecast</h2>${w.periods.map((p) => `<div class="card"><b>${esc(p.name)}: ${p.temp}°</b><div class="small">${esc(p.detail)}</div></div>`).join("")}`;
  }
  const shortText = (t) => (t.length > 24 ? t.split(" then ")[0].slice(0, 24) : t);

  async function renderFieldTripWeather() {
    const w = await getWeather();
    const boxes = $$(".fri-wx");
    if (!w || !boxes.length) return;
    const p = w.periods.find((x) => dayKey(x.start) === "2027-02-05" && x.isDay);
    boxes.forEach((b) => b.innerHTML = p ? `&#9925; Friday forecast: ${p.temp}°, ${esc(p.text)}` : "Friday's forecast will appear here about a week before the meeting.");
  }

  /* ---------------- sheet ---------------- */
  function openSheet(html) {
    $("#sheet-body").innerHTML = html;
    $("#sheet").hidden = false;
    $("#sheet-backdrop").hidden = false;
    $("#sheet").scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() {
    $("#sheet").hidden = true;
    $("#sheet-backdrop").hidden = true;
    document.body.style.overflow = "";
  }
  $("#sheet-backdrop").onclick = closeSheet;
  $(".sheet-close").onclick = closeSheet;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  /* ---------------- routing ---------------- */
  function currentRoute() {
    const h = location.hash.replace(/^#/, "") || "home";
    const [path, qs] = h.split("?");
    const [name, sub] = path.split("/");
    return { name, sub, params: Object.fromEntries(new URLSearchParams(qs || "")) };
  }
  function setTitle(t, s) { $("#title").textContent = t; $("#subtitle").textContent = s || ""; }

  function route() {
    closeSheet();
    const r = currentRoute();
    $$("#tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === r.name));
    $("#back").hidden = !(r.name === "more" && r.sub);
    if (r.name === "schedule") renderSchedule();
    else if (r.name === "map") renderMap(r.params);
    else if (r.name === "nearby") renderNearby();
    else if (r.name === "more" && r.sub && PAGES[r.sub]) { view.innerHTML = PAGES[r.sub](); afterPage(r.sub); }
    else if (r.name === "more") renderMore();
    else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  $("#back").onclick = () => { location.hash = "#more"; };

  // One delegated click handler for stars, session rows, and card links.
  view.addEventListener("click", onClick);
  $("#sheet-body").addEventListener("click", onClick);
  function onClick(e) {
    const star = e.target.closest("[data-star]");
    if (star) { e.stopPropagation(); toggleStar(star.dataset.star); if (currentRoute().name === "schedule" && schedState.mine) renderSchedule(); return; }
    const go = e.target.closest("[data-go]");
    if (go && !e.target.closest("a")) { location.hash = go.dataset.go; return; }
    const sess = e.target.closest("[data-session]");
    if (sess) { openSession(sess.dataset.session); return; }
    const closer = e.target.closest("[data-close]");
    if (closer) {
      // Same-hash links (e.g. already on the map) won't fire hashchange; handle directly.
      const href = closer.getAttribute("href");
      if (href === location.hash) { e.preventDefault(); route(); }
    }
  }

  /* ---------------- online / offline ---------------- */
  function netStatus() { $("#offline-pill").hidden = navigator.onLine; }
  window.addEventListener("online", netStatus);
  window.addEventListener("offline", netStatus);

  /* ---------------- start ---------------- */
  function splash() {
    const s = $("#splash");
    if (sessionStorage.getItem(KEY + "splashed")) { s.remove(); return; }
    sessionStorage.setItem(KEY + "splashed", "1");
    setTimeout(() => { s.classList.add("fade"); setTimeout(() => s.remove(), 500); }, 1100);
  }

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  splash();
  netStatus();
  route();
  // Keep "Now" / countdowns fresh while the app is open.
  setInterval(() => { const r = currentRoute(); if (r.name === "home" && $("#sheet").hidden) renderHome(); }, 60 * 1000);
})();

/* Renders the portfolio from window.PROFILE (data.js). */
(function () {
  "use strict";
  const P = window.PROFILE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (n, cls = "") => `<svg class="i ${cls}"><use href="#i-${n}"/></svg>`;
  const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "");
  const initials = (s) => s.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const ratioNum = (r = "1/1") => { const [w, h] = r.split("/").map(Number); return h / w; };

  document.title = `${P.name}, ${P.role}`;

  /* ---------- Intro ---------- */
  $("#name").textContent = `Hi, I'm ${P.firstName || P.name.split(" ")[0]}`;
  $("#role").textContent = P.role;

  const socialLinks = () => {
    const S = P.socials || {};
    return [
      S.linkedin && `<a href="${esc(S.linkedin)}"${ext(S.linkedin)} aria-label="LinkedIn">${icon("linkedin")}</a>`,
      S.github && `<a href="${esc(S.github)}"${ext(S.github)} aria-label="GitHub">${icon("github")}</a>`,
      S.x && `<a href="${esc(S.x)}"${ext(S.x)} aria-label="X">${icon("x")}</a>`,
      P.email && `<a href="mailto:${esc(P.email)}" aria-label="Email">${icon("mail")}</a>`,
    ].filter(Boolean).join("");
  };

  $("#bio").innerHTML = P.bio
    .map((para) => {
      const html = esc(para).replace(/\{\{(\w+)\}\}/g, (_, key) => {
        if (key === "socials") return `<span class="soc">${socialLinks()}</span>`;
        const h = P.highlights[key];
        if (!h) return "";
        const href = h.href === "mailto:" ? `mailto:${P.email}` : h.href;
        const inner = `${esc(h.text)}${h.icon ? icon(h.icon, h.icon === "loop" ? "spin" : "") : ""}`;
        return href
          ? `<a class="hl c-${h.color}" href="${esc(href)}"${ext(href)}>${inner}</a>`
          : `<span class="hl c-${h.color}">${inner}</span>`;
      });
      return `<p>${html}</p>`;
    })
    .join("");

  /* ---------- 3D scene builder (all sizes in em, world = 24em square) ---------- */
  const box = (w, d, h, x, y, z, cls, faces = {}) =>
    `<div class="box ${cls}" style="--w:${w}em;--d:${d}em;--h:${h}em;transform:translate3d(${x}em,${y}em,${z}em)">
      <div class="f f-top">${faces.top || ""}</div><div class="f f-front">${faces.front || ""}</div><div class="f f-right"></div></div>`;
  // an upright (or tilted) plane hinged at its bottom edge, which sits at (x, yBottom, z)
  const plane = (w, h, x, yBottom, z, tilt, inner, cls = "") =>
    `<div class="plane ${cls}" style="width:${w}em;height:${h}em;left:${x}em;top:${yBottom - h}em;transform-origin:50% 100%;transform:translateZ(${z}em) rotateX(${-tilt}deg)">${inner}</div>`;

  const TERM_DEFAULT = [
    ['dim', '$ npm run build'],
    ['ok', '✓ compiled 214 modules in 1.8s'],
    ['', '› refactor the cards to ease in, not snap'],
    ['dim', '  editing src/components/Card.tsx'],
    ['warn', '● running tests… (3s)'],
    ['ok', '✓ 48 passed'],
    ['acc', '~/projects/portfolio  main'],
  ];

  function screen(type, p) {
    switch (type) {
      case "terminal":
        return `<div class="screen term">${(p.lines || TERM_DEFAULT)
          .map(([c, t], i) => `<p class="${c}" style="animation-delay:${0.4 + i * 0.45}s">${esc(t)}</p>`)
          .join("")}<p style="animation-delay:${0.4 + 7 * 0.45}s">› <span class="cur"></span></p></div>`;
      case "eye":
        return `<div class="screen"><div class="eye"><div class="eye__white"><div class="eye__pupil"></div></div></div></div>`;
      case "sky":
        return `<div class="screen" data-sky><div class="menubar">Sky&nbsp;&nbsp;&nbsp;File&nbsp;&nbsp;&nbsp;View</div><div class="sky"><div class="sun"></div>
          <svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 60V34l8-6 6 4 9-14 7 8 6-5 10 13 8-9 7 6 9-16 8 11 6-5 6 7v32z" fill="#7d93ad"/><path d="M0 60V44l10-7 8 5 12-9 9 7 10-6 9 8 11-10 9 6 12-6 10 8v20z" fill="#4c6178"/><path d="M0 60V52l14-4 14 3 16-5 14 4 16-3 26 4v9z" fill="#2c3a4a"/></svg></div></div>`;
      case "chart": {
        const vals = [38, 52, 44, 66, 58, 74, 62, 81, 70, 88, 79, 95];
        return `<div class="screen chart"><div class="chart__kpis">${(p.kpis || [["Users", "12.4k"], ["Events", "58k"], ["Uptime", "99.9%"]]).map(([k, v]) => `<span>${esc(k)}<b>${esc(v)}</b></span>`).join("")}</div>
          <div class="chart__line"></div><div class="chart__bars">${vals.map((v, i) => `<i style="--v:${v}%;animation-delay:${i * -0.2}s"></i>`).join("")}</div></div>`;
      }
      case "shop":
        return `<div class="screen shop"><div class="shop__jar"></div><div><p>NEW BLEND</p><h4>${esc(p.title.split(" ")[0])}<br>Spice</h4><p>Hand-mixed in small batches.</p><button tabindex="-1">Add to cart</button></div></div>`;
      case "app":
        return `<div class="screen"><span class="notch"></span><div class="app"><div class="app__lvl"><span>Level 12</span><span>🔥 9</span></div><div class="app__xp"><i></i></div><div class="app__hero"></div><div class="app__btn">Start workout</div></div></div>`;
      case "shader":
        return `<div class="screen shader"><i></i><i></i><i></i></div>`;
      case "nodes":
        return `<div class="screen nodes"><svg viewBox="0 0 100 62" preserveAspectRatio="none"><path d="M22 14C40 14 38 30 52 30"/><path d="M22 46C40 46 38 30 52 30"/><path d="M60 30C72 30 70 14 80 14"/><path d="M60 30C72 30 70 46 80 46"/></svg>
          <span class="n" style="left:4%;top:16%;--nc:#7c9cff"><b></b>Research</span><span class="n" style="left:4%;top:67%;--nc:#ffb86b"><b></b>Drafts</span>
          <span class="n hot" style="left:40%;top:41%;--nc:#ff8a5b"><b></b>Review</span><span class="n" style="left:74%;top:16%;--nc:#6be3a4"><b></b>Ship</span>
          <span class="n" style="left:74%;top:67%;--nc:#d68bff"><b></b>Notify</span></div>`;
      case "chat":
        return `<div class="screen chatui"><aside><b>CapeFix</b><span class="on">Chats</span><span>Leads</span><span>Bookings</span></aside>
          <div class="chatui__main"><p class="bot" style="animation-delay:.3s">Hi! How can I help today?</p>
          <p class="me" style="animation-delay:1.1s">My geyser is leaking. Can someone come on Friday?</p>
          <p class="bot" style="animation-delay:2s">I can book that. 10:00 or 14:00?</p>
          <p class="me" style="animation-delay:2.8s">14:00 please</p>
          <span class="lead" style="animation-delay:3.5s">✓ Lead captured · Booking Fri 14:00</span></div></div>`;
      case "docs":
        return `<div class="screen docsui"><div class="docsui__page"><b>Lease_Agreement.pdf</b><i></i><i></i><i class="hit"></i><i></i><i></i><i></i><i class="hit hit--2"></i><i></i><i></i></div>
          <div class="docsui__chat"><p class="me" style="animation-delay:.4s">What is the notice period?</p>
          <p class="bot" style="animation-delay:1.4s">Two calendar months, in writing.<span class="cite">p. 4</span></p>
          <p class="me" style="animation-delay:2.4s">Can I sublet?</p>
          <p class="bot" style="animation-delay:3.2s">Only with written consent.<span class="cite">p. 7</span></p></div></div>`;
      case "poster":
        return `<div class="screen poster"><div>${esc(initials(p.title))}<small>${esc(p.title.toUpperCase())}</small></div></div>`;
      default:
        return `<div class="screen"></div>`;
    }
  }

  function device(p) {
    const scr = screen(p.screen, p);
    const Z = 4; // plinth height
    switch (p.device) {
      case "monitor":
        return (
          box(5, 3.5, 0.4, 9.5, 11, Z, "dev", {}) +
          plane(1.4, 5.2, 11.3, 11.6, Z + 0.4, 90, "", "dev-neck") +
          plane(18, 11, 3, 12.4, Z + 3.6, 88, `<div class="bezel" style="height:100%">${scr}</div>`)
        );
      case "phone":
        return plane(7.4, 15, 8.3, 13.5, Z, 78, `<div class="phone" style="height:100%">${scr}</div>`);
      case "tv":
        return (
          box(11, 10, 10.5, 6.5, 5, Z, "dev", {
            front: `<div class="tv-face">${scr}</div><span class="tv-grill"></span><span class="tv-knob"></span>`,
          }) + `<div class="plane" style="left:4em;top:16.5em;transform:translateZ(${Z + 0.05}em) rotateZ(-25deg)"><span class="cable"></span></div>`
        );
      case "kiosk":
        return (
          box(15, 7, 2, 4.5, 10, Z, "dev", {}) +
          plane(15, 9.5, 4.5, 12.5, Z + 2, 48,
            `<div class="bezel" style="height:100%;background:var(--acc);padding:0.6em 0.6em 0.6em 3em;position:relative"><div class="kiosk-btns"><i></i><i></i><i></i><i></i><i></i></div>${scr}</div>`)
        );
      case "laptop":
      default:
        return (
          box(13, 9, 0.5, 5.5, 8.5, Z, "dev", { top: `<span class="keys"></span><span class="pad"></span>` }) +
          plane(13, 8.6, 5.5, 8.5, Z + 0.5, 76, `<div class="lid" style="height:100%">${scr}</div>`)
        );
    }
  }

  function scene(p) {
    if (p.image) return `<img class="render" src="${esc(p.image)}" alt="" loading="lazy">`;
    return `<div class="stage stage--${esc(p.device || "laptop")}"><div class="floor-shadow"></div>
      <div class="world" style="--acc:${esc(p.accent || "#9aa3ad")}">
        ${box(20, 20, 4, 2, 2, 0, "plinth")}
        ${device(p)}
      </div></div>`;
  }

  /* ---------- Work grid ---------- */
  const cols = $$(".work__col");
  const tileHTML = (p) => `
    <a class="tile" href="#/${esc(p.slug)}" style="--ratio:${esc(p.ratio || "1/1")}" aria-label="${esc(p.title)}">
      ${scene(p)}
      <span class="caption"><span>${p.number ? `<em>${esc(p.number)}</em>` : ""}${esc(p.title)}</span>${icon("arrow")}</span>
    </a>`;
  const twoCol = matchMedia("(min-width: 761px)");
  function layoutWork() {
    cols.forEach((c) => (c.innerHTML = ""));
    if (twoCol.matches) {
      const h = [0, 0];
      P.projects.forEach((p) => {
        const i = h[0] <= h[1] + 0.05 ? 0 : 1;
        cols[i].insertAdjacentHTML("beforeend", tileHTML(p));
        h[i] += ratioNum(p.ratio) + 0.06;
      });
    } else cols[0].innerHTML = P.projects.map(tileHTML).join("");
    observeTiles();
    paintSky();
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  function observeTiles() {
    $$(".tile").forEach((t, i) => { t.style.transitionDelay = `${(i % 2) * 90}ms`; io.observe(t); });
  }

  // gentle parallax tilt
  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest?.(".tile, .detail__media");
    if (!t) return;
    const r = t.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    const w = $(".world", t);
    if (w) { w.style.setProperty("--tz", `${x * -14}deg`); w.style.setProperty("--tx", `${y * -6}deg`); }
  });
  document.addEventListener("pointerout", (e) => {
    const t = e.target.closest?.(".tile, .detail__media");
    if (t && !t.contains(e.relatedTarget)) { const w = $(".world", t); if (w) { w.style.setProperty("--tz", "0deg"); w.style.setProperty("--tx", "0deg"); } }
  });

  /* Sky colours follow the visitor's local time */
  function paintSky() {
    const h = new Date().getHours() + new Date().getMinutes() / 60;
    const stops = [
      [0, "#0b1430", "#27304f", 95], [5.5, "#2b3a6b", "#e79a7a", 78], [7, "#6f9fe0", "#f6c9a0", 55],
      [12, "#3d86e0", "#b8daf7", 18], [17, "#5a86c8", "#f3c48f", 45], [19, "#3a3f78", "#f08a6a", 80],
      [20.5, "#151c3f", "#4a3a6a", 95], [24, "#0b1430", "#27304f", 95],
    ];
    let k = stops.findIndex((s) => s[0] > h) - 1;
    const s = stops[Math.max(0, k)];
    $$("[data-sky]").forEach((el) => { el.style.setProperty("--sky1", s[1]); el.style.setProperty("--sky2", s[2]); el.style.setProperty("--sun", s[3] + "%"); });
  }

  /* ---------- Footer ---------- */
  $("#dock").innerHTML = `${socialLinks()}<button data-top aria-label="Back to top">${icon("up")}</button>`;
  $("#copy").textContent = `© ${new Date().getFullYear()} ${P.name}`;
  $("#peek").href = `mailto:${P.email}`;
  $("#peekFace").textContent = initials(P.name);

  /* ---------- Detail view & routing ---------- */
  const home = $("#home"), detail = $("#detail");
  let homeScroll = 0, cameFromHome = false;

  function renderDetail(p) {
    const i = P.projects.indexOf(p), next = P.projects[(i + 1) % P.projects.length];
    const words = [p.summary, p.problem, p.solution, ...(p.body || [])].join(" ").split(/\s+/).length;
    const read = p.read || `${Math.max(1, Math.round(words / 200))} min read`;
    const links = [
      p.link && `<a class="out" href="${esc(p.link)}"${ext(p.link)}>${icon("arrow")}Live site</a>`,
      p.repo && `<a class="out" href="${esc(p.repo)}"${ext(p.repo)}>${icon("github")}Source code</a>`,
    ].filter(Boolean).join("");
    $("#detailBody").innerHTML = `
      <div class="detail__meta"><span>${p.number ? esc(p.number) + " · " : ""}${esc((p.tags || []).join(" · ") || p.updated || "")}</span><span>${esc(read)}</span></div>
      <div class="detail__media">${scene(p)}</div>
      <div class="detail__text">
        ${links ? `<div class="links">${links}</div>` : ""}
        <h1>${esc(p.title)}</h1>
        ${p.summary ? `<p class="lede">${esc(p.summary)}</p>` : ""}
        ${p.problem ? `<h2>Problem</h2><p>${esc(p.problem)}</p>` : ""}
        ${p.solution ? `<h2>Solution</h2><p>${esc(p.solution)}</p>` : ""}
        ${(p.body || []).map((t) => `<p>${esc(t)}</p>`).join("")}
        ${p.skills?.length ? `<h2>Key skills</h2><ul class="chips">${p.skills.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
        ${next !== p ? `<a class="next" href="#/${esc(next.slug)}"><small>Next project</small><span>${esc(next.title)}${icon("arrow")}</span></a>` : ""}
      </div>`;
    document.title = `${p.title}, ${P.name}`;
    paintSky();
  }

  function route() {
    const m = location.hash.match(/^#\/(.+)$/);
    const p = m && P.projects.find((x) => x.slug === decodeURIComponent(m[1]));
    if (p) {
      if (!home.hidden) { homeScroll = scrollY; cameFromHome = true; }
      renderDetail(p);
      home.hidden = true; detail.hidden = false;
      detail.classList.remove("is-entering"); void detail.offsetWidth; detail.classList.add("is-entering");
      scrollTo(0, 0);
    } else {
      const wasDetail = !detail.hidden;
      detail.hidden = true; home.hidden = false;
      document.title = `${P.name}, ${P.role}`;
      if (wasDetail) {
        home.classList.remove("is-entering"); void home.offsetWidth; home.classList.add("is-entering");
        scrollTo(0, homeScroll);
        $$(".tile").forEach((t) => t.classList.add("is-in"));
      }
      const target = location.hash.length > 1 && !location.hash.startsWith("#/") && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }
  addEventListener("hashchange", route);

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-theme-toggle]")) {
      const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = t;
      localStorage.setItem("theme", t);
    }
    if (e.target.closest("[data-back]")) {
      e.preventDefault();
      if (cameFromHome) history.back();
      else { history.pushState(null, "", location.pathname); route(); }
    }
    if (e.target.closest("[data-top]")) scrollTo({ top: 0, behavior: "smooth" });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detail.hidden) $("[data-back]").click();
  });

  twoCol.addEventListener("change", layoutWork);
  layoutWork();
  route();
  setInterval(paintSky, 60000);
})();

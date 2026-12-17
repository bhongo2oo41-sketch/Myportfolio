/* Renders the portfolio from window.PROFILE (data.js) and wires up interactions. */
(function () {
  "use strict";
  const P = window.PROFILE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
  const ext = (url) => (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "");
  const hueOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const fmt = (n) => (typeof n === "number" ? n.toLocaleString() : n);
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  const avatar = (cls = "") =>
    `<div class="avatar ${cls}">${P.avatar ? `<img src="${esc(P.avatar)}" alt="${esc(P.name)}">` : esc(P.initials)}</div>`;
  const personAvatar = (name) =>
    `<div class="avatar" style="background:linear-gradient(135deg,hsl(${hueOf(name)} 65% 50%),hsl(${hueOf(name) + 40} 65% 40%))">${esc(initials(name))}</div>`;
  const genMedia = (title, hue, showTitle = true) => `
    <div class="gen ${showTitle ? "gen--titled" : ""}" style="--h:${hue}"></div>
    <div class="gen__win" style="--h:${hue}"><div class="gen__bar"><i></i><i></i><i></i></div>
      <div class="gen__content"><span></span><span></span><span></span></div></div>
    ${showTitle ? `<div class="gen__title">${esc(title)}</div>` : ""}`;
  const coverHTML = () =>
    P.cover
      ? `<img src="${esc(P.cover)}" alt="">`
      : `<div class="cover__code" aria-hidden="true"><span class="c">// hello, world</span>
<span class="k">const</span> me = {
  role: <span class="s">"${esc(P.headline.split("·")[0].trim())}"</span>,
  based: <span class="s">"${esc(P.location.split(",")[0])}"</span>,
  open: <span class="k">true</span>,
};<span class="caret"></span></div>`;

  document.title = `${P.name} | Portfolio`;
  $("#brandMark").textContent = P.initials;

  /* ---------- Left mini card ---------- */
  $("#miniCard").innerHTML = `
    <div class="cover mini__cover"></div>
    <div class="mini__body">
      ${avatar()}
      <a class="mini__name" href="#profile">${esc(P.name)}</a>
      <p class="mini__head">${esc(P.headline)}</p>
    </div>
    <div class="mini__stats">
      <a class="mini__stat" href="#analytics"><span>Profile viewers</span><b data-count="${P.stats.views}">0</b></a>
      <a class="mini__stat" href="#activity"><span>Projects shipped</span><b>${P.posts.length}</b></a>
    </div>
    <div class="mini__cta">Let's build something together<a href="#" data-open-msg>${icon("star")}Start a conversation</a></div>`;
  $("#resumeLink").href = P.resume;

  /* ---------- Profile card ---------- */
  const L = P.links;
  const linkItems = [
    L.website && `<a href="${esc(L.website)}"${ext(L.website)}>${icon("link")}Website</a>`,
    L.github && `<a href="${esc(L.github)}"${ext(L.github)}>${icon("github")}GitHub</a>`,
    L.linkedin && `<a href="${esc(L.linkedin)}"${ext(L.linkedin)}>${icon("external")}LinkedIn</a>`,
    L.x && `<a href="${esc(L.x)}"${ext(L.x)}>${icon("x")}X</a>`,
  ].filter(Boolean).join("");
  $("#profile").innerHTML = `
    <div class="cover">${coverHTML()}</div>
    <div class="profile__body">
      <div class="avatar-wrap">${avatar()}${P.openTo ? '<span class="otw-ring"></span><span class="otw-tag">#OpenToWork</span>' : ""}</div>
      <div class="profile__top">
        <div>
          <h1 class="profile__name">${esc(P.name)}
            <span class="verified" title="Verified">${icon("check")}</span>
            ${P.pronouns ? `<span class="pronouns">(${esc(P.pronouns)})</span>` : ""}</h1>
          <p class="profile__headline">${esc(P.headline)}</p>
          <p class="profile__meta"><span>${esc(P.location)}</span><span class="dot"></span>
            <button class="link" data-copy-email>Contact info</button></p>
          <div class="profile__links">${linkItems}</div>
          <p class="profile__meta"><a class="link" href="#recommendations">${esc(P.stats.connections)} connections</a></p>
        </div>
        <div class="profile__org">
          <div class="org"><span class="org__logo">${icon("briefcase")}</span>${esc(P.company)}</div>
          <div class="org"><span class="org__logo">${icon("school")}</span>${esc(P.school)}</div>
        </div>
      </div>
      <div class="profile__actions">
        <button class="btn btn--primary" data-open-msg>${icon("send")}Hire me</button>
        <a class="btn btn--outline" href="${esc(P.resume)}" download>${icon("download")}Résumé</a>
        <button class="btn btn--ghost" data-share>${icon("link")}Share profile</button>
      </div>
      ${P.openTo ? `
      <div class="otw-box">
        <div><b>${esc(P.openTo.title)}</b><p>${P.openTo.roles.map(esc).join(", ")}</p><small>${esc(P.openTo.detail)}</small></div>
        <button class="link" data-open-msg>Get in touch</button>
      </div>` : ""}
    </div>`;

  /* ---------- Analytics ---------- */
  $("#analytics").innerHTML = `
    <div class="section__head"><div><h2 class="section__title">Analytics</h2>
      <p class="section__sub">${icon("eye")}Private to you — just kidding, it's a portfolio</p></div></div>
    <div class="analytics">
      <div class="stat">${icon("users")}<div><b data-count="${P.stats.views}">0</b><small>profile views</small></div></div>
      <div class="stat">${icon("chart")}<div><b data-count="${P.stats.impressions}">0</b><small>post impressions</small></div></div>
      <div class="stat">${icon("search")}<div><b data-count="${P.posts.reduce((a, p) => a + p.likes, 0)}">0</b><small>project reactions</small></div></div>
    </div>`;

  /* ---------- About ---------- */
  $("#about").innerHTML = `
    <div class="section__head"><h2 class="section__title">About</h2></div>
    <p class="about__text" id="aboutText">${esc(P.about)}</p>
    <button class="about__more" id="aboutMore">see more</button>
    <div style="clear:both"></div>
    <div class="top-skills">${icon("star")}<div><b>Top skills</b><span>${P.topSkills.map(esc).join(" • ")}</span></div></div>`;
  $("#aboutMore").addEventListener("click", (e) => {
    const open = $("#aboutText").classList.toggle("is-open");
    e.currentTarget.textContent = open ? "see less" : "see more";
    e.currentTarget.style.marginTop = open ? "0" : "";
  });

  /* ---------- Featured ---------- */
  $("#featured").innerHTML = `
    <div class="section__head"><h2 class="section__title">Featured</h2></div>
    <div class="carousel">
      <button class="carousel__btn carousel__btn--l" aria-label="Previous">${icon("arrow-l")}</button>
      <div class="carousel__track">
        ${P.featured.map((f) => `
          <a class="feat" href="${esc(f.link)}"${ext(f.link)}>
            <div class="feat__media">${genMedia(f.title, f.hue, false)}</div>
            <div class="feat__body"><div class="feat__kind">${esc(f.kind)}</div>
              <div class="feat__title">${esc(f.title)}</div><div class="feat__desc">${esc(f.desc)}</div></div>
          </a>`).join("")}
      </div>
      <button class="carousel__btn carousel__btn--r" aria-label="Next">${icon("arrow-r")}</button>
    </div>`;
  (() => {
    const track = $(".carousel__track"), l = $(".carousel__btn--l"), r = $(".carousel__btn--r");
    const update = () => {
      l.disabled = track.scrollLeft < 4;
      r.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    l.onclick = () => track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
    r.onclick = () => track.scrollBy({ left: track.clientWidth, behavior: "smooth" });
    track.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  })();

  /* ---------- Activity (projects as posts) ---------- */
  const allTags = [...new Set(P.posts.flatMap((p) => p.tags))];
  const liked = store.get("liked", {});
  $("#activity").innerHTML = `
    <div class="section__head"><div><h2 class="section__title">Activity</h2>
      <p class="section__sub"><a class="link" href="#analytics">${esc(P.stats.connections)} followers</a></p></div>
      <button class="btn btn--outline btn--sm" data-open-msg>Collaborate</button></div>
    <div class="tabs" role="tablist">
      <button class="tab is-active" data-filter="*">All projects</button>
      ${allTags.slice(0, 5).map((t) => `<button class="tab" data-filter="${esc(t)}">${esc(t)}</button>`).join("")}
    </div>
    <div class="posts">
      ${P.posts.map((p) => {
        const isLiked = !!liked[p.id];
        return `
        <article class="post" id="${esc(p.id)}" data-tags="${esc(p.tags.join("|"))}">
          <div class="post__head">${avatar()}
            <div class="post__who"><b>${esc(P.name)}</b><small>${esc(P.headline)}</small>
              <small>${esc(p.time)} · ${icon("eye")}</small></div></div>
          <h3 class="post__title">${esc(p.title)}</h3>
          <p class="post__body">${esc(p.body)}</p>
          <div class="post__tags">${p.tags.map((t) => `<a href="#activity" data-tag="${esc(t)}">#${esc(t.replace(/\s+/g, ""))}</a>`).join("")}</div>
          <a class="post__media" href="${esc(p.live || p.repo)}"${ext(p.live || p.repo)} aria-label="Open ${esc(p.title)}">
            ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy">` : genMedia(p.title, p.hue)}</a>
          <div class="post__counts">
            <span class="reacts"><i>👍</i><i>❤️</i><i>👏</i><span data-likes>${fmt(p.likes + (isLiked ? 1 : 0))}</span></span>
            <span>${p.comments} comments · ${p.reposts} reposts</span>
          </div>
          <div class="post__actions">
            <button class="act ${isLiked ? "is-liked" : ""}" data-like="${esc(p.id)}" data-base="${p.likes}" aria-pressed="${isLiked}">${icon("like")}<span>Like</span></button>
            <a class="act" href="${esc(p.live)}"${ext(p.live)}>${icon("external")}<span>Live</span></a>
            <a class="act" href="${esc(p.repo)}"${ext(p.repo)}>${icon("github")}<span>Code</span></a>
            <button class="act" data-share="#${esc(p.id)}">${icon("send")}<span>Share</span></button>
          </div>
        </article>`;
      }).join("")}
    </div>`;

  const filterPosts = (tag) => {
    $$(".tab").forEach((t) => t.classList.toggle("is-active", t.dataset.filter === tag));
    $$(".post").forEach((p) => (p.hidden = tag !== "*" && !p.dataset.tags.split("|").includes(tag)));
  };
  $("#activity").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-filter]");
    const tag = e.target.closest("[data-tag]");
    const like = e.target.closest("[data-like]");
    if (tab) filterPosts(tab.dataset.filter);
    if (tag) {
      e.preventDefault();
      if (!$(`.tab[data-filter="${CSS.escape(tag.dataset.tag)}"]`)) {
        $(".tabs").insertAdjacentHTML("beforeend", `<button class="tab" data-filter="${esc(tag.dataset.tag)}">${esc(tag.dataset.tag)}</button>`);
      }
      filterPosts(tag.dataset.tag);
      $("#activity").scrollIntoView({ behavior: "smooth" });
    }
    if (like) {
      const id = like.dataset.like;
      liked[id] = !liked[id];
      store.set("liked", liked);
      like.classList.toggle("is-liked", liked[id]);
      like.setAttribute("aria-pressed", liked[id]);
      $("[data-likes]", like.closest(".post")).textContent = fmt(+like.dataset.base + (liked[id] ? 1 : 0));
    }
  });

  /* ---------- Experience ---------- */
  $("#experience").innerHTML = `
    <div class="section__head"><h2 class="section__title">Experience</h2></div>
    <ul class="xp">${P.experience.map((x) => `
      <li class="xp__item">
        <div class="xp__logo" style="--h:${hueOf(x.company)}">${esc(x.company[0])}</div>
        <div>
          <div class="xp__role">${esc(x.role)}</div>
          <div class="xp__co">${esc(x.company)} · ${esc(x.type)}</div>
          <div class="xp__meta">${esc(x.start)} – ${x.end === "Present" ? '<span class="current">Present</span>' : esc(x.end)} · ${esc(duration(x.start, x.end))}</div>
          <div class="xp__meta">${esc(x.location)}</div>
          <ul class="xp__list">${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          ${x.skills?.length ? `<div class="xp__skills">${icon("award")}<b>Skills:</b> ${x.skills.map(esc).join(" · ")}</div>` : ""}
        </div>
      </li>`).join("")}</ul>`;

  /* ---------- Education + certifications ---------- */
  $("#education").innerHTML = `
    <div class="section__head"><h2 class="section__title">Education</h2></div>
    <ul class="xp">${P.education.map((e) => `
      <li class="xp__item"><div class="xp__logo" style="--h:${hueOf(e.school)}">${icon("school")}</div>
        <div><div class="xp__role">${esc(e.school)}</div><div class="xp__co">${esc(e.degree)}</div>
        <div class="xp__meta">${esc(e.start)} – ${esc(e.end)}</div><p style="margin-top:6px">${esc(e.detail)}</p></div></li>`).join("")}
    ${(P.certifications || []).map((c) => `
      <li class="xp__item"><div class="xp__logo" style="--h:${hueOf(c.issuer)}">${icon("award")}</div>
        <div><div class="xp__role">${esc(c.name)}</div><div class="xp__co">${esc(c.issuer)}</div>
        <div class="xp__meta">Issued ${esc(c.date)}</div></div></li>`).join("")}</ul>`;

  /* ---------- Skills ---------- */
  const endorsed = store.get("endorsed", {});
  const maxE = Math.max(...P.skills.map((s) => s.endorsements)) + 1;
  const SHOW = 4;
  $("#skills").innerHTML = `
    <div class="section__head"><h2 class="section__title">Skills</h2></div>
    <ul class="skills">${P.skills.map((s, i) => {
      const on = !!endorsed[s.name], n = s.endorsements + (on ? 1 : 0);
      return `<li class="skill ${on ? "is-endorsed" : ""} ${i >= SHOW ? "is-hidden" : ""}">
        <div><div class="skill__name">${esc(s.name)}</div>
          <div class="skill__end">${icon("users")}<span data-n>${n}</span> endorsements</div>
          <div class="bar"><span data-w="${(n / maxE) * 100}"></span></div></div>
        <button class="btn btn--ghost btn--sm" data-endorse="${esc(s.name)}" data-base="${s.endorsements}">
          ${icon(on ? "check" : "plus")}<span>${on ? "Endorsed" : "Endorse"}</span></button>
      </li>`;
    }).join("")}</ul>
    ${P.skills.length > SHOW ? `<button class="section__foot" id="skillsMore">Show all ${P.skills.length} skills ${icon("arrow-r")}</button>` : ""}`;
  $("#skills").addEventListener("click", (e) => {
    const b = e.target.closest("[data-endorse]");
    if (b) {
      const name = b.dataset.endorse, li = b.closest(".skill");
      endorsed[name] = !endorsed[name];
      store.set("endorsed", endorsed);
      const n = +b.dataset.base + (endorsed[name] ? 1 : 0);
      li.classList.toggle("is-endorsed", endorsed[name]);
      $("[data-n]", li).textContent = n;
      $(".bar span", li).style.width = (n / maxE) * 100 + "%";
      b.innerHTML = `${icon(endorsed[name] ? "check" : "plus")}<span>${endorsed[name] ? "Endorsed" : "Endorse"}</span>`;
      if (endorsed[name]) toast(`Thanks for endorsing ${name}!`);
    }
    if (e.target.closest("#skillsMore")) {
      const hidden = $$(".skill.is-hidden");
      if (hidden.length) {
        hidden.forEach((li) => { li.classList.remove("is-hidden"); li.dataset.extra = ""; animateBars(li); });
        e.target.closest("#skillsMore").innerHTML = `Show less ${icon("chevron")}`;
      } else {
        $$(".skill[data-extra]").forEach((li) => li.classList.add("is-hidden"));
        e.target.closest("#skillsMore").innerHTML = `Show all ${P.skills.length} skills ${icon("arrow-r")}`;
      }
    }
  });

  /* ---------- Recommendations ---------- */
  $("#recommendations").innerHTML = `
    <div class="section__head"><h2 class="section__title">Recommendations</h2></div>
    <div class="tabs"><button class="tab is-active">Received</button></div>
    <div class="recs">${P.recommendations.map((r) => `
      <div class="rec">${personAvatar(r.name)}
        <div><b>${esc(r.name)}</b><small>${esc(r.title)}</small><small>${esc(r.relation)}</small>
        <p>“${esc(r.text)}”</p></div></div>`).join("")}</div>`;

  /* ---------- Right rail ---------- */
  if (P.openTo) {
    $("#openCard").innerHTML = `
      <div class="side__title">${esc(P.openTo.title)} <span class="current">Available</span></div>
      <p class="side__sub">${esc(P.openTo.detail)}</p>
      <div class="roles">${P.openTo.roles.map((r) => `<span class="chip">${esc(r)}</span>`).join("")}</div>
      <button class="btn btn--primary btn--block" data-open-msg>${icon("send")}Message me</button>`;
  } else $("#openCard").remove();

  $("#stackCard").innerHTML = `
    <div class="side__title">Tools I use daily</div>
    <ul class="stack">${P.stack.map((s) => `
      <li><span class="stack__logo" style="--h:${hueOf(s.name)}">${esc(s.name.slice(0, 2))}</span>
        <div><b>${esc(s.name)}</b><small>${esc(s.note)}</small></div></li>`).join("")}</ul>`;

  $("#contactCard").innerHTML = `
    <div class="side__title">Contact info</div>
    <button class="contact-row" style="width:calc(100% + 16px)" data-copy-email>${icon("mail")}<span>${esc(P.email)}</span><em>Copy</em></button>
    ${L.github ? `<a class="contact-row" href="${esc(L.github)}"${ext(L.github)}>${icon("github")}<span>GitHub</span><em>↗</em></a>` : ""}
    ${L.linkedin ? `<a class="contact-row" href="${esc(L.linkedin)}"${ext(L.linkedin)}>${icon("external")}<span>LinkedIn</span><em>↗</em></a>` : ""}
    <div class="contact-row">${icon("pin")}<span>${esc(P.location)}</span></div>`;

  $("#foot").innerHTML = `
    <a href="#about">About</a> · <a href="#activity">Projects</a> · <a href="#experience">Experience</a> · <a href="${esc(P.resume)}" download>Résumé</a><br>
    <span class="brandline"><b>${esc(P.initials)}</b> ${esc(P.name)} © ${new Date().getFullYear()}</span><br>
    <span>Press <kbd>⌘K</kbd> to search</span>`;

  $("#msgAvatar").innerHTML = avatar();

  /* ---------- Helpers ---------- */
  function duration(start, end) {
    const parse = (s) => (s === "Present" ? new Date() : new Date(s.includes(" ") ? `1 ${s}` : `1 Jan ${s}`));
    const a = parse(start), b = parse(end);
    let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() + 1;
    if (isNaN(m) || m < 1) return "";
    const y = Math.floor(m / 12); m %= 12;
    return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
  }
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("is-show"), 2600);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch { prompt("Copy:", text); }
  }
  function animateBars(root = document) {
    $$(".bar span", root).forEach((b) => requestAnimationFrame(() => (b.style.width = b.dataset.w + "%")));
  }
  function countUp(el) {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1200;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e).toLocaleString();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Global actions ---------- */
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-copy-email]")) copy(P.email, "Email copied to clipboard");
    const share = e.target.closest("[data-share]");
    if (share) {
      const url = location.href.split("#")[0] + (share.dataset.share || "");
      if (navigator.share && matchMedia("(pointer:coarse)").matches) navigator.share({ title: document.title, url }).catch(() => {});
      else copy(url, "Link copied to clipboard");
    }
    if (e.target.closest("[data-open-msg]")) { e.preventDefault(); openMsg(true); }
  });

  /* Theme */
  $("#themeBtn").addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
  });

  /* Messaging drawer */
  const msg = $("#msg");
  function openMsg(force) {
    const open = force ?? msg.dataset.open !== "true";
    msg.dataset.open = open;
    msg.classList.toggle("is-mobile-open", open);
    $("#msgToggle").setAttribute("aria-expanded", open);
    if (open) setTimeout(() => $("input", msg).focus({ preventScroll: true }), 300);
  }
  $("#msgToggle").addEventListener("click", () => openMsg());
  $("#msgOpen").addEventListener("click", () => openMsg(true));
  $("#msgOpenMobile").addEventListener("click", () => openMsg());
  $("#msgBody").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = encodeURIComponent(`Hello from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    location.href = `mailto:${P.email}?subject=${subject}&body=${body}`;
    toast("Opening your email app…");
  });

  /* Reveal + count-up + bars on scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      $$("[data-count]", en.target).forEach((c) => { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } });
      animateBars(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal, #miniCard").forEach((el) => io.observe(el));

  /* Scroll-spy for top nav */
  const spyMap = { profile: "top", about: "top", analytics: "top", featured: "activity", activity: "activity", experience: "experience", education: "experience", skills: "skills", recommendations: "skills" };
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const key = spyMap[en.target.id];
      $$(".nav__item[data-spy]").forEach((n) => n.classList.toggle("is-active", n.dataset.spy === key));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$(".main > section").forEach((s) => spy.observe(s));

  /* ---------- Command palette ---------- */
  const pal = $("#palette"), input = $("#paletteInput"), list = $("#paletteList");
  const items = [
    ...[["profile", "Profile", "home"], ["about", "About", "users"], ["featured", "Featured", "star"], ["activity", "Projects", "grid"],
      ["experience", "Experience", "briefcase"], ["education", "Education", "school"], ["skills", "Skills", "award"], ["recommendations", "Recommendations", "quote"]]
      .map(([id, label, ic]) => ({ group: "Sections", label, icon: ic, run: () => $("#" + id).scrollIntoView({ behavior: "smooth" }) })),
    ...P.posts.map((p) => ({ group: "Projects", label: p.title, hint: p.tags.join(", "), icon: "grid", run: () => { filterPosts("*"); $("#" + p.id).scrollIntoView({ behavior: "smooth" }); } })),
    ...P.skills.map((s) => ({ group: "Skills", label: s.name, hint: `${s.endorsements} endorsements`, icon: "award", run: () => { $("#skills").scrollIntoView({ behavior: "smooth" }); } })),
    ...P.experience.map((x) => ({ group: "Experience", label: `${x.role} · ${x.company}`, icon: "briefcase", run: () => $("#experience").scrollIntoView({ behavior: "smooth" }) })),
    { group: "Actions", label: "Toggle dark mode", icon: "moon", run: () => $("#themeBtn").click() },
    { group: "Actions", label: "Copy email address", hint: P.email, icon: "mail", run: () => copy(P.email, "Email copied to clipboard") },
    { group: "Actions", label: "Send a message", icon: "chat", run: () => openMsg(true) },
    { group: "Actions", label: "Download résumé", icon: "download", run: () => $("#resumeLink").click() },
    L.github && { group: "Actions", label: "Open GitHub", icon: "github", run: () => open(L.github, "_blank", "noopener") },
  ].filter(Boolean);
  let results = [], sel = 0;
  function renderPalette() {
    const q = input.value.trim().toLowerCase();
    results = items.filter((it) => !q || (it.label + " " + (it.hint || "") + " " + it.group).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, results.length - 1));
    if (!results.length) { list.innerHTML = `<li class="palette__empty">No results for “${esc(input.value)}”</li>`; return; }
    let g = "", html = "";
    results.forEach((it, i) => {
      if (it.group !== g) { g = it.group; html += `<li class="palette__group" role="presentation">${esc(g)}</li>`; }
      html += `<li class="palette__opt" role="option" data-i="${i}" aria-selected="${i === sel}">${icon(it.icon)}<span>${esc(it.label)}</span>${it.hint ? `<small>${esc(it.hint)}</small>` : ""}</li>`;
    });
    list.innerHTML = html;
    $('[aria-selected="true"]', list)?.scrollIntoView({ block: "nearest" });
  }
  function openPalette() { pal.hidden = false; input.value = ""; sel = 0; renderPalette(); input.focus(); document.body.style.overflow = "hidden"; }
  function closePalette() { pal.hidden = true; document.body.style.overflow = ""; }
  function runSel(i = sel) { const it = results[i]; if (!it) return; closePalette(); setTimeout(it.run, 50); }
  $("#searchBtn").addEventListener("click", openPalette);
  input.addEventListener("input", () => { sel = 0; renderPalette(); });
  list.addEventListener("click", (e) => { const o = e.target.closest("[data-i]"); if (o) runSel(+o.dataset.i); });
  list.addEventListener("mousemove", (e) => {
    const o = e.target.closest("[data-i]");
    if (o && +o.dataset.i !== sel) { sel = +o.dataset.i; $$(".palette__opt", list).forEach((x) => x.setAttribute("aria-selected", +x.dataset.i === sel)); }
  });
  pal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) closePalette(); });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPalette() : closePalette(); return; }
    if (e.key === "/" && pal.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openPalette(); return; }
    if (pal.hidden) { if (e.key === "Escape" && msg.dataset.open === "true") openMsg(false); return; }
    if (e.key === "Escape") closePalette();
    else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % results.length; renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + results.length) % results.length; renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runSel(); }
  });
})();

/* ==========================================================
   Shared site behaviour: header, tabs, publications, blog
   ========================================================== */

document.documentElement.classList.add("js");

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------- Header: shadow on scroll + mobile menu ---------- */
(function header() {
  const wrap = document.querySelector(".site-header-wrap");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");

  if (wrap) {
    const onScroll = () => wrap.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }
})();

/* ---------- Active tab ---------- */
(function activeTab() {
  const links = [...document.querySelectorAll(".site-nav a[data-nav]")];
  const page = document.body.dataset.page;

  // Separate pages (blog, resources, photography): highlight their tab
  if (page && page !== "home") {
    links.forEach((a) => a.classList.toggle("active", a.dataset.nav === page));
    return;
  }

  // Home page: highlight the tab for the section currently in view
  const sections = links
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const visible = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      let best = null;
      let bestRatio = 0;
      visible.forEach((ratio, id) => {
        if (ratio > bestRatio) { best = id; bestRatio = ratio; }
      });
      links.forEach((a) => a.classList.toggle("active", a.dataset.nav === best));
    },
    { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
  );
  sections.forEach((s) => observer.observe(s));
})();

/* ---------- Reveal-on-scroll ---------- */
(function reveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
})();

/* ---------- Footer year ---------- */
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Publications (from publications.js) ---------- */
(function renderPublications() {
  const list = document.getElementById("publication-list");
  if (!list) return;

  const scholar = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.scholarUrl) || "#";

  if (typeof PUBLICATIONS === "undefined" || !PUBLICATIONS.length) {
    list.innerHTML = `<li class="status-note">Publications will appear here once
      <code>publications.js</code> is generated. Meanwhile, see
      <a class="text-link" href="${escapeHTML(scholar)}" target="_blank" rel="noopener">Google Scholar</a>.</li>`;
    return;
  }

  const names = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.authorHighlight) || [];
  const highlight = (authors) => {
    let safe = escapeHTML(authors);
    names.forEach((n) => {
      const safeName = escapeHTML(n);
      safe = safe.split(safeName).join(`<strong>${safeName}</strong>`);
    });
    return safe;
  };

  list.innerHTML = PUBLICATIONS.map((pub) => {
    const href = pub.url || scholar;
    const year = pub.year ? `<span class="tag tag-gold">${escapeHTML(pub.year)}</span>` : "";
    const cited = pub.cited && pub.cited !== "0"
      ? `<span class="tag">Cited by ${escapeHTML(pub.cited)}</span>` : "";
    return `
      <li class="pub-entry">
        <div>
          <h3>${escapeHTML(pub.title)}</h3>
          <p>${highlight(pub.authors)}</p>
          <p class="pub-venue">${escapeHTML(pub.venue)}</p>
          <div class="tag-row">${year}${cited}</div>
        </div>
        <a class="tag tag-sage pub-go" href="${escapeHTML(href)}" target="_blank" rel="noopener">${pub.url ? "Read" : "Scholar"} ↗</a>
      </li>`;
  }).join("");
})();

/* ---------- Blog rows (shared by home preview + blog page) ---------- */
function postRowHTML(p, href) {
  return `
    <li>
      <a class="post-row" href="${href}">
        <div class="date-block">
          <span class="m">${escapeHTML(p.month)}</span>
          <span class="d">${escapeHTML(p.day)}</span>
          <span class="y">${escapeHTML(p.year)}</span>
        </div>
        <div>
          <h3>${escapeHTML(p.title)}</h3>
          <p>${escapeHTML(p.excerpt)}</p>
          <div class="tag-row">${p.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
        </div>
        <span class="arrow">→</span>
      </a>
    </li>`;
}

(function renderBlogPreview() {
  const list = document.getElementById("post-preview");
  if (!list || typeof POSTS === "undefined") return;
  list.innerHTML = POSTS.slice(0, 3)
    .map((p) => postRowHTML(p, `blog.html#${encodeURIComponent(p.id)}`)).join("");
})();

/* ---------- Blog: full page (list + single post) ---------- */
(function blogPage() {
  const listView = document.getElementById("blog-index");
  const postView = document.getElementById("blog-post");
  if (!listView || !postView || typeof POSTS === "undefined") return;

  const list = document.getElementById("post-list");
  list.innerHTML = POSTS.map((p) => postRowHTML(p, `#${encodeURIComponent(p.id)}`)).join("");

  function show() {
    const id = decodeURIComponent(location.hash.slice(1));
    const post = POSTS.find((p) => p.id === id);
    if (post) {
      document.getElementById("post-eyebrow").textContent = post.tags.join(" · ");
      document.getElementById("post-title").textContent = post.title;
      document.getElementById("post-date").textContent = `${post.month} ${post.day}, ${post.year}`;
      document.getElementById("post-body").innerHTML = post.body; // your own HTML
      document.title = `${post.title} | Julianna J. Harden`;
      listView.hidden = true;
      postView.hidden = false;
    } else {
      document.title = "Blog | Julianna J. Harden";
      listView.hidden = false;
      postView.hidden = true;
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", show);
  show();
})();

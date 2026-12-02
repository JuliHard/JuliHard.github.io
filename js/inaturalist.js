/* ==========================================================
   iNaturalist + photography galleries
   Uses the public iNaturalist API (no key needed).
   ========================================================== */

const INAT_API = "https://api.inaturalist.org/v1/observations";

const ANIMAL_GROUPS = new Set([
  "Animalia", "Aves", "Mammalia", "Insecta", "Reptilia", "Amphibia",
  "Arachnida", "Mollusca", "Actinopterygii",
]);
const GROUP_LABELS = {
  Plantae: "Plants", Fungi: "Fungi", Aves: "Birds", Mammalia: "Mammals",
  Insecta: "Insects", Reptilia: "Reptiles", Amphibia: "Amphibians",
  Arachnida: "Arachnids", Mollusca: "Mollusks", Actinopterygii: "Fishes",
  Animalia: "Animals", Chromista: "Chromista", Protozoa: "Protozoa",
};

function inatSize(url, size) {
  return (url || "").replace(/\/(square|small|thumb|medium|large|original)\./, `/${size}.`);
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function shortPlace(place) {
  if (!place) return "";
  const parts = place.split(",").map((p) => p.trim()).filter(Boolean);
  return parts.slice(-2).join(" · ");
}

function normalize(o) {
  const t = o.taxon || {};
  const photo = (o.photos && o.photos[0] && o.photos[0].url) || "";
  return {
    id: o.id,
    url: o.uri || `https://www.inaturalist.org/observations/${o.id}`,
    photo,
    common: t.preferred_common_name || "",
    scientific: t.name || o.species_guess || "Unknown",
    iconic: t.iconic_taxon_name || "",
    observedOn: o.observed_on || "",
    year: (o.observed_on || "").slice(0, 4),
    place: o.place_guess || "",
    quality: o.quality_grade || "",
    rank: t.rank || "",
  };
}

async function fetchObservations({ perPage = 200, maxPages = 10 } = {}) {
  const user = SITE_CONFIG.inatUsername;
  const all = [];
  for (let page = 1; page <= maxPages; page++) {
    const params = new URLSearchParams({
      user_login: user,
      photos: "true",
      per_page: String(perPage),
      page: String(page),
      order: "desc",
      order_by: "observed_on",
    });
    if (SITE_CONFIG.inatStartDate) params.set("d1", SITE_CONFIG.inatStartDate);
    const res = await fetch(`${INAT_API}?${params}`);
    if (!res.ok) throw new Error(`iNaturalist returned ${res.status}`);
    const data = await res.json();
    all.push(...data.results.map(normalize));
    if (all.length >= data.total_results || data.results.length < perPage) break;
  }
  return all;
}

function cardHTML(obs, { asButton = false } = {}) {
  const common = obs.common ? `<span class="common-name">${escapeHTML(obs.common)}</span>` : "";
  const meta = [shortPlace(obs.place), formatDate(obs.observedOn)].filter(Boolean).join(" · ");
  const inner = `
    <img src="${escapeHTML(inatSize(obs.photo, "medium"))}" alt="${escapeHTML(obs.common || obs.scientific)}" loading="lazy">
    <span class="inat-overlay">
      ${common}
      <span class="scientific-name">${escapeHTML(obs.scientific)}</span>
      ${meta ? `<span class="observation-meta">${escapeHTML(meta)}</span>` : ""}
    </span>`;
  return asButton
    ? `<button type="button" class="inat-card" data-obs-id="${obs.id}">${inner}</button>`
    : `<a class="inat-card" href="${escapeHTML(obs.url)}" target="_blank" rel="noopener">${inner}</a>`;
}

/* ---------- Homepage strip ---------- */
(async function homeGallery() {
  const grid = document.getElementById("home-inat-gallery");
  if (!grid) return;
  const count = SITE_CONFIG.homeObservationCount || 8;
  try {
    const params = new URLSearchParams({
      user_login: SITE_CONFIG.inatUsername,
      photos: "true",
      per_page: String(count),
      order: "desc",
      order_by: "observed_on",
    });
    if (SITE_CONFIG.inatStartDate) params.set("d1", SITE_CONFIG.inatStartDate);
    const res = await fetch(`${INAT_API}?${params}`);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    const obs = data.results.map(normalize);
    grid.innerHTML = obs.length
      ? obs.map((o) => cardHTML(o)).join("")
      : `<div class="gallery-placeholder">No observations found yet.</div>`;
    const counter = document.getElementById("inat-total");
    if (counter && data.total_results) counter.textContent = data.total_results.toLocaleString();
  } catch (err) {
    grid.innerHTML = `<div class="gallery-placeholder">Couldn't reach iNaturalist right now.
      <a class="text-link" style="color:inherit" href="https://www.inaturalist.org/people/${encodeURIComponent(SITE_CONFIG.inatUsername)}" target="_blank" rel="noopener">View on iNaturalist →</a></div>`;
  }
})();

/* ---------- Shared dialog ---------- */
const dialog = document.getElementById("observation-dialog");
const dialogContent = document.getElementById("dialog-content");
if (dialog) {
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

function openObservation(obs) {
  dialog.classList.remove("dialog-photo-only");
  const row = (label, value) => value ? `<div><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>` : "";
  dialogContent.innerHTML = `
    <div class="dialog-image-wrap"><img src="${escapeHTML(inatSize(obs.photo, "large"))}" alt="${escapeHTML(obs.common || obs.scientific)}"></div>
    <div class="dialog-copy">
      <p class="eyebrow">${escapeHTML(GROUP_LABELS[obs.iconic] || "Observation")}</p>
      <h2>${escapeHTML(obs.common || obs.scientific)}</h2>
      <p class="dialog-scientific">${escapeHTML(obs.scientific)}</p>
      <dl>
        ${row("Observed", formatDate(obs.observedOn))}
        ${row("Place", obs.place)}
        ${row("Rank", obs.rank)}
        ${row("Quality", obs.quality === "research" ? "Research grade" : obs.quality.replace("_", " "))}
      </dl>
      <a class="button" href="${escapeHTML(obs.url)}" target="_blank" rel="noopener">View on iNaturalist ↗</a>
    </div>`;
  dialog.showModal();
}

function openPhoto(photo) {
  dialog.classList.add("dialog-photo-only");
  const meta = [photo.location, photo.date].filter(Boolean).join(" · ");
  dialogContent.innerHTML = `
    <div class="dialog-image-wrap"><img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.title || "Photograph")}"></div>
    ${(photo.title || photo.caption || meta) ? `
    <div class="dialog-copy">
      ${photo.title ? `<h2>${escapeHTML(photo.title)}</h2>` : ""}
      ${photo.caption ? `<p class="prose">${escapeHTML(photo.caption)}</p>` : ""}
      ${meta ? `<p class="eyebrow" style="margin:0">${escapeHTML(meta)}</p>` : ""}
    </div>` : ""}`;
  dialog.showModal();
}

/* ---------- Photography gallery ---------- */
(function photography() {
  const grid = document.getElementById("photo-gallery");
  if (!grid) return;
  const photos = typeof PHOTOS !== "undefined" ? PHOTOS : [];
  if (!photos.length) {
    grid.innerHTML = `<div class="gallery-placeholder" style="column-span:all">
      <div>Photographs coming soon.<br><small>Add images to <code>images/photography/</code> and list them in <code>js/config.js</code>.</small></div></div>`;
    return;
  }
  grid.innerHTML = photos.map((p, i) => {
    const meta = [p.location, p.date].filter(Boolean).join(" · ");
    return `
    <button type="button" class="photo-item" data-photo="${i}">
      <img src="${escapeHTML(p.src)}" alt="${escapeHTML(p.title || "Photograph")}" loading="lazy">
      ${(p.title || meta) ? `<span class="inat-overlay">
        ${p.title ? `<span class="common-name">${escapeHTML(p.title)}</span>` : ""}
        ${meta ? `<span class="observation-meta">${escapeHTML(meta)}</span>` : ""}
      </span>` : ""}
    </button>`;
  }).join("");
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-photo]");
    if (btn) openPhoto(photos[Number(btn.dataset.photo)]);
  });
})();

/* ---------- Observation browser (photography.html) ---------- */
(async function browser() {
  const grid = document.getElementById("inat-browser");
  if (!grid) return;

  const PAGE = 24;
  const els = {
    search: document.getElementById("filter-search"),
    group: document.getElementById("filter-group"),
    year: document.getElementById("filter-year"),
    sort: document.getElementById("filter-sort"),
    status: document.getElementById("browser-status-text"),
    more: document.getElementById("load-more"),
    shuffle: document.getElementById("shuffle"),
  };
  let all = [];
  let filtered = [];
  let shown = PAGE;

  grid.innerHTML = `<div class="gallery-placeholder">Loading observations…</div>`;
  try {
    all = await fetchObservations();
  } catch (err) {
    grid.innerHTML = `<div class="gallery-placeholder">Couldn't reach iNaturalist right now. Please try again later.</div>`;
    els.status.textContent = "";
    els.more.hidden = true;
    return;
  }

  // Year options
  [...new Set(all.map((o) => o.year).filter(Boolean))]
    .sort((a, b) => b - a)
    .forEach((y) => els.year.insertAdjacentHTML("beforeend", `<option value="${y}">${y}</option>`));

  function matchesGroup(o, g) {
    if (g === "all") return true;
    if (g === "animals") return ANIMAL_GROUPS.has(o.iconic);
    return o.iconic === g;
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function apply({ reset = true } = {}) {
    const q = els.search.value.trim().toLowerCase();
    const g = els.group.value;
    const y = els.year.value;
    filtered = all.filter((o) =>
      matchesGroup(o, g) &&
      (y === "all" || o.year === y) &&
      (!q || `${o.common} ${o.scientific} ${o.place}`.toLowerCase().includes(q))
    );
    const s = els.sort.value;
    if (s === "oldest") filtered.sort((a, b) => a.observedOn.localeCompare(b.observedOn));
    else if (s === "taxon") filtered.sort((a, b) => a.scientific.localeCompare(b.scientific));
    else if (s === "random") shuffleArray(filtered);
    else filtered.sort((a, b) => b.observedOn.localeCompare(a.observedOn));
    if (reset) shown = PAGE;
    render();
  }

  function render() {
    const slice = filtered.slice(0, shown);
    grid.innerHTML = slice.length
      ? slice.map((o) => cardHTML(o, { asButton: true })).join("")
      : `<div class="gallery-placeholder">No observations match those filters.</div>`;
    els.status.textContent = `Showing ${slice.length} of ${filtered.length} observations`;
    els.more.hidden = shown >= filtered.length;
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-obs-id]");
    if (!btn) return;
    const obs = all.find((o) => String(o.id) === btn.dataset.obsId);
    if (obs) openObservation(obs);
  });

  let t;
  els.search.addEventListener("input", () => { clearTimeout(t); t = setTimeout(apply, 180); });
  [els.group, els.year, els.sort].forEach((el) => el.addEventListener("change", () => apply()));
  els.more.addEventListener("click", () => { shown += PAGE; render(); });
  els.shuffle.addEventListener("click", () => {
    const visible = filtered.slice(0, shown);
    filtered = [...shuffleArray(visible), ...filtered.slice(shown)];
    render();
  });

  apply();
})();

(function () {
  const articles = window.ARTICLES || [];
  const grid = document.getElementById("grid");
  const lead = document.getElementById("lead");
  const filters = document.getElementById("filters");

  // Header bits
  const todayEl = document.getElementById("today");
  if (todayEl) {
    todayEl.textContent = new Date().toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const categories = ["All", ...new Set(articles.map((a) => a.category))];
  let active = "All";

  function articleHref(id) {
    return "article.html?id=" + encodeURIComponent(id);
  }

  function cardHTML(a) {
    return `
      <a class="card" href="${articleHref(a.id)}">
        <img class="card-img" src="${a.image}" alt="" loading="lazy" />
        <span class="cat">${a.category}</span>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <p class="byline">By ${a.author} &middot; ${a.date}</p>
      </a>`;
  }

  function renderLead(a) {
    if (!lead || !a) return;
    lead.innerHTML = `
      <a class="lead-main" href="${articleHref(a.id)}">
        <img class="hero-img" src="${a.image}" alt="" />
        <span class="cat">${a.category}</span>
        <h2>${a.title}</h2>
        <p class="excerpt">${a.excerpt}</p>
        <p class="byline">By ${a.author} &middot; ${a.date}</p>
      </a>
      <div class="lead-side">
        ${articles
          .filter((x) => x.id !== a.id)
          .slice(0, 3)
          .map(
            (x) => `
          <a class="side-item" href="${articleHref(x.id)}">
            <span class="cat">${x.category}</span>
            <h3>${x.title}</h3>
            <p class="byline">By ${x.author} &middot; ${x.date}</p>
          </a>`
          )
          .join("")}
      </div>`;
  }

  function renderGrid() {
    if (!grid) return;
    const list =
      active === "All" ? articles : articles.filter((a) => a.category === active);
    grid.innerHTML = list.map(cardHTML).join("");
  }

  function renderFilters() {
    if (!filters) return;
    filters.innerHTML = categories
      .map(
        (c) =>
          `<button data-cat="${c}" class="${c === active ? "active" : ""}">${c}</button>`
      )
      .join("");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      active = btn.dataset.cat;
      renderFilters();
      renderGrid();
    });
  }

  if (lead) renderLead(articles[0]);
  if (filters) renderFilters();
  if (grid) renderGrid();

  // Nav category links scroll to the filter
  document.querySelectorAll("[data-cat]").forEach((el) => {
    if (el.tagName !== "A") return;
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = el.dataset.cat;
      if (!categories.includes(cat)) return;
      active = cat;
      renderFilters();
      renderGrid();
      const target = filters || grid;
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

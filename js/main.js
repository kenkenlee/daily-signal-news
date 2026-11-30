(function () {
  const articles = window.ARTICLES || [];
  const grid = document.getElementById("grid");
  const lead = document.getElementById("lead");
  const filters = document.getElementById("filters");
  const I18N = window.I18N;

  let active = "All";

  function loc(a, field) {
    const zhField = field + "Zh";
    if (I18N.isZh() && a[zhField]) return a[zhField];
    return a[field];
  }

  function articleHref(id) {
    return "article.html?id=" + encodeURIComponent(id);
  }

  function categories() {
    return ["All", ...new Set(articles.map((a) => a.category))];
  }

  function byline(a) {
    return `${I18N.t("by")} ${a.author} &middot; ${I18N.formatDate(a.date)}`;
  }

  function cardHTML(a) {
    return `
      <a class="card" href="${articleHref(a.id)}">
        <img class="card-img" src="${a.image}" alt="" loading="lazy" />
        <span class="cat">${I18N.cat(a.category)}</span>
        <h3>${loc(a, "title")}</h3>
        <p>${loc(a, "excerpt")}</p>
        <p class="byline">${byline(a)}</p>
      </a>`;
  }

  function renderLead(a) {
    if (!lead || !a) return;
    lead.innerHTML = `
      <a class="lead-main" href="${articleHref(a.id)}">
        <img class="hero-img" src="${a.image}" alt="" />
        <span class="cat">${I18N.cat(a.category)}</span>
        <h2>${loc(a, "title")}</h2>
        <p class="excerpt">${loc(a, "excerpt")}</p>
        <p class="byline">${byline(a)}</p>
      </a>
      <div class="lead-side">
        ${articles
          .filter((x) => x.id !== a.id)
          .slice(0, 3)
          .map(
            (x) => `
          <a class="side-item" href="${articleHref(x.id)}">
            <span class="cat">${I18N.cat(x.category)}</span>
            <h3>${loc(x, "title")}</h3>
            <p class="byline">${byline(x)}</p>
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
    filters.innerHTML = categories()
      .map(
        (c) =>
          `<button data-cat="${c}" class="${c === active ? "active" : ""}">${I18N.cat(c)}</button>`
      )
      .join("");
  }

  function renderAll() {
    renderFilters();
    renderGrid();
    if (lead) renderLead(articles[0]);
  }

  if (filters) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      active = btn.dataset.cat;
      renderAll();
    });
  }

  document.querySelectorAll("a[data-cat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const cat = el.dataset.cat;
      if (!categories().includes(cat)) return;
      e.preventDefault();
      active = cat;
      renderAll();
      const target = filters || grid;
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  renderAll();
  I18N.onChange(renderAll);
})();

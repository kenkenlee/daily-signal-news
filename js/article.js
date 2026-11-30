(function () {
  const articles = window.ARTICLES || [];
  const container = document.getElementById("article");
  const relatedGrid = document.getElementById("relatedGrid");
  const I18N = window.I18N;

  function loc(a, field) {
    const zhField = field + "Zh";
    if (I18N.isZh() && a[zhField]) return a[zhField];
    return a[field];
  }

  function byline(a) {
    return `${I18N.t("by")} ${a.author} &middot; ${I18N.formatDate(a.date)}`;
  }

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const article = articles.find((a) => a.id === id) || articles[0];

  function render() {
    if (!article) {
      container.innerHTML = `<p>${I18N.t("notFound")}</p>`;
      return;
    }

    document.title = loc(article, "title") + " — The Daily Signal";

    container.innerHTML = `
      <span class="cat">${I18N.cat(article.category)}</span>
      <h1>${loc(article, "title")}</h1>
      <p class="standfirst">${loc(article, "excerpt")}</p>
      <p class="byline">${byline(article)}</p>
      <img class="hero-img" src="${article.image}" alt="" />
      <div class="article-body">
        ${loc(article, "body").map((p) => `<p>${p}</p>`).join("")}
      </div>`;

    if (relatedGrid) {
      relatedGrid.innerHTML = articles
        .filter((a) => a.id !== article.id)
        .slice(0, 3)
        .map(
          (a) => `
        <a class="card" href="article.html?id=${encodeURIComponent(a.id)}">
          <img class="card-img" src="${a.image}" alt="" loading="lazy" />
          <span class="cat">${I18N.cat(a.category)}</span>
          <h3>${loc(a, "title")}</h3>
          <p>${loc(a, "excerpt")}</p>
          <p class="byline">${byline(a)}</p>
        </a>`
        )
        .join("");
    }
  }

  render();
  I18N.onChange(render);
})();

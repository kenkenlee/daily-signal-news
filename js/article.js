(function () {
  const articles = window.ARTICLES || [];
  const container = document.getElementById("article");
  const relatedGrid = document.getElementById("relatedGrid");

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

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const article = articles.find((a) => a.id === id) || articles[0];

  if (!article) {
    container.innerHTML = "<p>Article not found.</p>";
    return;
  }

  document.title = article.title + " — The Daily Signal";

  container.innerHTML = `
    <span class="cat">${article.category}</span>
    <h1>${article.title}</h1>
    <p class="standfirst">${article.excerpt}</p>
    <p class="byline">By ${article.author} &middot; ${article.date}</p>
    <img class="hero-img" src="${article.image}" alt="" />
    <div class="article-body">
      ${article.body.map((p) => `<p>${p}</p>`).join("")}
    </div>`;

  if (relatedGrid) {
    relatedGrid.innerHTML = articles
      .filter((a) => a.id !== article.id)
      .slice(0, 3)
      .map(
        (a) => `
      <a class="card" href="article.html?id=${encodeURIComponent(a.id)}">
        <img class="card-img" src="${a.image}" alt="" loading="lazy" />
        <span class="cat">${a.category}</span>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <p class="byline">By ${a.author} &middot; ${a.date}</p>
      </a>`
      )
      .join("");
  }
})();

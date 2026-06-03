let activeFilter = "all";

const container = document.getElementById("posts-container");
const empty = document.getElementById("empty");
const buttons = document.querySelectorAll("[data-filter]");

/* Component */
const createPostCard = (item) => {
  const col = document.createElement("div");
  col.className = "col-12 col-md-4 col-lg-3";

  col.innerHTML = `
    <article class="card h-100" id="post-${item.id}">
      <img src="${item.image}" class="card-img-top" alt="${item.title}">

      <div class="card-body d-flex flex-column">
        <span class="text-uppercase text-muted">${item.type}</span>

        <h3 class="card-title h5 mt-2">${item.title}</h3>

        <p class="card-text text-muted">${item.excerpt}</p>

        <a href="${item.url}"
           class="btn btn-sm btn-outline-dark mt-auto"
           aria-label="${
             item.type === "video"
               ? `Watch video about ${item.title}`
               : `Read more about ${item.title}`
           }">
          ${item.type === "video" ? "Watch video" : "Read more"}
        </a>
      </div>
    </article>
  `;

  return col;
};

/* Posts state */
const toggleEmptyState = (isEmpty) => {
  empty.classList.toggle("d-none", !isEmpty);
};

/* Render Posts */
const render = (data) => {
  container.innerHTML = "";

  const filtered = data.filter(
    (item) => activeFilter === "all" || item.type === activeFilter
  );

  toggleEmptyState(filtered.length === 0);

  if (filtered.length === 0) return;

  const fragment = document.createDocumentFragment();

  filtered.forEach((item) => {
    fragment.appendChild(createPostCard(item));
  });

  container.appendChild(fragment);
};

/* init */
fetch("./data/data.json")
  .then((res) => res.json())
  .then((data) => {
    render(data);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        render(data);
      });
    });
  });
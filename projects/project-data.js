(() => {
  "use strict";

  const PROJECTS = [
    {
      episode: "Episode 01",
      title: "Sakura UI Kit",
      desc: "Soft, reusable UI components library (cards, buttons, forms) with accessibility and clean spacing.",
      tags: ["HTML", "CSS", "A11y"],
      live: "#",
      github: "#"
    },
    {
      episode: "Episode 02",
      title: "Starlight Dashboard",
      desc: "Responsive admin dashboard layout with filters, sections, and keyboard-friendly navigation patterns.",
      tags: ["Bootstrap", "JS", "Responsive"],
      live: "#",
      github: "#"
    },
    {
      episode: "Episode 03",
      title: "Kitsune Shop",
      desc: "Minimal e-commerce UI (product list + cart interactions) built with vanilla JS and clean component patterns.",
      tags: ["HTML", "CSS", "Vanilla JS"],
      live: "#",
      github: "#"
    },
    {
      episode: "Episode 04",
      title: "Midnight Notes",
      desc: "Notes app UI with localStorage, search, and smooth micro-animations (no frameworks).",
      tags: ["JS", "localStorage", "UX"],
      live: "#",
      github: "#"
    },
    {
      episode: "Episode 05",
      title: "Aurora API Explorer",
      desc: "REST API explorer UI: fetch data, loading states, error handling, and pagination patterns.",
      tags: ["REST", "Fetch", "Git"],
      live: "#",
      github: "#"
    }
  ];

  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  const escapeHTML = (str) => {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  };

  const makeTag = (t) => `<span class="tag">${escapeHTML(t)}</span>`;

  const makeCard = (p) => {
    const tags = (p.tags || []).map(makeTag).join("");

    return `
      <div class="col-md-6 col-lg-4">
        <article class="project-card reveal" data-reveal>
          <div class="project-top">
            <div class="project-badge">${escapeHTML(p.episode || "")}</div>
            <div class="project-title h5 mb-0">${escapeHTML(p.title || "")}</div>
          </div>

          <p class="text-muted mt-2 mb-3">${escapeHTML(p.desc || "")}</p>

          <div class="project-tags" aria-label="Tech tags">
            ${tags}
          </div>

          <div class="project-actions mt-3">
            <a class="btn btn-sm btn-primary-soft"
               href="${escapeHTML(p.live || "#")}"
               target="_blank" rel="noopener"
               aria-label="Open ${escapeHTML(p.title)} live demo">
              Live
            </a>

            <a class="btn btn-sm btn-outline-soft"
               href="${escapeHTML(p.github || "#")}"
               target="_blank" rel="noopener"
               aria-label="Open ${escapeHTML(p.title)} GitHub repository">
              GitHub
            </a>
          </div>
        </article>
      </div>
    `;
  };

  grid.insertAdjacentHTML("beforeend", PROJECTS.map(makeCard).join(""));

})();

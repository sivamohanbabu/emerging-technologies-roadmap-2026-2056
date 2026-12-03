document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const searchInput = document.getElementById("tech-search");
  const domainCards = document.querySelectorAll(".domain-card");
  const horizonCards = document.querySelectorAll(".horizon-card");
  const stepBoxes = document.querySelectorAll(".step-box");

  // Theme toggle
  const savedTheme = localStorage.getItem("tech-roadmap-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  updateThemeButton(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("tech-roadmap-theme", next);
    updateThemeButton(next);
  });

  function updateThemeButton(theme) {
    if (!themeBtn) return;
    themeBtn.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
  }

  // Horizon filter tabs
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const horizon = btn.dataset.horizon;

      horizonCards.forEach((hc) => {
        if (horizon === "all") {
          hc.classList.remove("highlighted");
        } else {
          hc.classList.toggle("highlighted", hc.dataset.horizon === horizon);
        }
      });

      stepBoxes.forEach((box) => {
        if (horizon === "all") {
          box.classList.remove("dimmed", "focused");
        } else if (box.dataset.horizon === horizon) {
          box.classList.remove("dimmed");
          box.classList.add("focused");
        } else {
          box.classList.add("dimmed");
          box.classList.remove("focused");
        }
      });
    });
  });

  // Live keyword search across domain cards
  searchInput?.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    domainCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.classList.toggle("hidden", query.length > 0 && !text.includes(query));
    });
  });

  // Lightbox image zoom
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = trigger.dataset.title || img.alt;
      lightboxDesc.textContent = trigger.dataset.desc || "";
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove("open");
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});

(() => {
  "use strict";

  const cards = Array.from(document.querySelectorAll(".dashboard-card"));
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");

  function renderSearch(query) {
    const term = query.trim().toLowerCase();
    results.replaceChildren();
    if (!term) {
      results.hidden = true;
      return;
    }
    const matches = cards.filter(card => {
      const label = card.querySelector(".card-label");
      const labelText = label ? label.textContent.trim().toLowerCase() : "";
      return card.dataset.search.includes(term) || labelText.includes(term);
    });
    if (!matches.length) {
      const message = document.createElement("p");
      message.textContent = "No matching services found.";
      results.append(message);
    } else {
      matches.forEach(card => {
        const link = document.createElement("a");
        link.href = card.href;
        const cardLabel = card.querySelector(".card-label");
        link.textContent = cardLabel ? cardLabel.textContent.trim() : card.dataset.search.replace(/\b\w/g, c => c.toUpperCase());
        if (card.target) link.target = card.target;
        if (card.rel) link.rel = card.rel;
        if (card.dataset.unavailable) {
          link.addEventListener("click", event => event.preventDefault());
        }
        results.append(link);
      });
    }
    results.hidden = false;
  }

  input.addEventListener("input", () => renderSearch(input.value));
  form.addEventListener("submit", event => {
    event.preventDefault();
    renderSearch(input.value);
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".search-section")) results.hidden = true;
  });
  cards.forEach(card => {
    if (card.dataset.unavailable) card.addEventListener("click", event => event.preventDefault());
  });

  document.querySelectorAll("[data-slider]").forEach(track => {
    const slides = Array.from(track.querySelectorAll(".promo-slide"));
    const name = track.dataset.slider;
    const toggle = document.querySelector(`[data-toggle="${name}"]`);
    let active = 0;
    let playing = true;
    let timer = null;
    function show(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === active));
    }
    function start() {
      stop();
      if (playing) timer = window.setInterval(() => show(active + 1), 4500);
    }
    function stop() {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
    }
    toggle.addEventListener("click", () => {
      playing = !playing;
      toggle.innerHTML = playing ? "<span>Ⅱ</span>" : "<span>▶</span>";
      toggle.setAttribute("aria-label", playing ? "Pause promotional slider" : "Play promotional slider");
      if (playing) start(); else stop();
    });
    track.addEventListener("keydown", event => {
      if (event.key === "ArrowRight") show(active + 1);
      if (event.key === "ArrowLeft") show(active - 1);
    });
    start();
  });
})();

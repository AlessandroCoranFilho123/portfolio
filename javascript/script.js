document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".projeto-card");

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      filters.forEach((btn) => {
        btn.classList.toggle("active", btn === filter);
        btn.setAttribute("aria-pressed", String(btn === filter));
      });

      const category = filter.getAttribute("data-filter");

      cards.forEach((card) => {
        if (
          category === "todos" ||
          card.getAttribute("data-category") === category
        ) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
});

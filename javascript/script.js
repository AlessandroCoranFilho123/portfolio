document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initFilters();
});

/* ── Menu de navegação mobile ─────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu-principal");

  if (!toggle || !menu) return;

  function fecharMenu() {
    menu.classList.remove("aberto");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu de navegação");
  }

  toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  // Fecha o menu após escolher uma seção
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) fecharMenu();
  });

  // Padrão de disclosure (APG): Escape fecha e devolve o foco ao botão
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("aberto")) {
      fecharMenu();
      toggle.focus();
    }
  });

  // Fecha ao clicar fora do menu
  document.addEventListener("click", (event) => {
    if (menu.classList.contains("aberto") && !event.target.closest("header")) {
      fecharMenu();
    }
  });
}

/* ── Filtros de projetos com estado na URL ────────────────────── */
function initFilters() {
  const filters = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".projeto-card");
  const categorias = ["todos", "frontend", "backend"];

  if (!filters.length || !cards.length) return;

  function applyFilter(category, updateUrl) {
    filters.forEach((btn) => {
      const ativo = btn.getAttribute("data-filter") === category;
      btn.classList.toggle("active", ativo);
      btn.setAttribute("aria-pressed", String(ativo));
    });

    cards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "todos" && card.getAttribute("data-category") !== category
      );
    });

    if (updateUrl) {
      const url = new URL(location.href);
      if (category === "todos") {
        url.searchParams.delete("filtro");
      } else {
        url.searchParams.set("filtro", category);
      }
      history.replaceState(null, "", url);
    }
  }

  filters.forEach((filter) => {
    filter.addEventListener("click", () => applyFilter(filter.getAttribute("data-filter"), true));
  });

  // Deep-link: ?filtro=frontend|backend aplica o filtro inicial
  const inicial = new URLSearchParams(location.search).get("filtro");
  if (inicial && categorias.includes(inicial) && inicial !== "todos") {
    applyFilter(inicial, false);
  }
}

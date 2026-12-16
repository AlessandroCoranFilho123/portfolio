document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initFilters();
  initLightbox();
  initReveal();
});

/* ── Tema claro/escuro ─────────────────────────────────────────── */
function initTheme() {
  const root = document.documentElement;
  const botao = document.querySelector(".theme-toggle");
  const metaCor = document.querySelector('meta[name="theme-color"]');

  function aplicar(tema) {
    root.setAttribute("data-theme", tema);
    if (metaCor) metaCor.setAttribute("content", tema === "light" ? "#fafaf9" : "#0a0a0a");
    if (botao) {
      botao.setAttribute("aria-label", tema === "light" ? "Ativar tema escuro" : "Ativar tema claro");
    }
  }

  // Padrão: grafite escuro; respeita a preferência salva no navegador
  let salvo = "dark";
  try {
    salvo = localStorage.getItem("theme") || "dark";
  } catch (e) {
    /* localStorage indisponível: segue com o padrão */
  }
  aplicar(salvo);

  if (botao) {
    botao.addEventListener("click", () => {
      const atual = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const novo = atual === "light" ? "dark" : "light";
      aplicar(novo);
      try {
        localStorage.setItem("theme", novo);
      } catch (e) {
        /* sem persistência: alterna só nesta sessão */
      }
    });
  }
}

/* ── Animação de entrada ao rolar ─────────────────────────────── */
function initReveal() {
  const alvos = document.querySelectorAll(".section-head, .skill-item, .certificado-card");
  if (!alvos.length) return;

  // Sem animações quando o usuário pede movimento reduzido
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Só esconde o conteúdo quando há JS ativo (classe no <html>)
  document.documentElement.classList.add("reveal-ativo");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visivel");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  alvos.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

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
      // data-category pode listar várias categorias (ex.: "frontend backend" para full stack)
      const categoriasCard = (card.getAttribute("data-category") || "").split(/\s+/);
      card.classList.toggle(
        "hidden",
        category !== "todos" && !categoriasCard.includes(category)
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

/* ── Lightbox de certificados ─────────────────────────────────── */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const btnClose = document.querySelector(".lightbox-close");
  const btnPrev = document.querySelector(".lightbox-prev");
  const btnNext = document.querySelector(".lightbox-next");

  if (!lightbox || !lightboxImg || !btnClose || !btnPrev || !btnNext) return;

  const imagens = Array.from(document.querySelectorAll(".certificado-img"));
  let indiceAtual = 0;

  function abrir(indice) {
    if (indice < 0 || indice >= imagens.length) return;
    indiceAtual = indice;
    const img = imagens[indice];
    lightboxImg.src = img.getAttribute("src");
    lightboxImg.alt = img.getAttribute("alt");
    lightbox.classList.add("aberto");
    lightbox.setAttribute("aria-hidden", "false");
    btnClose.focus();
    document.body.style.overflow = "hidden";
  }

  function fechar() {
    lightbox.classList.remove("aberto");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function irPara(direcao) {
    let prox = indiceAtual + direcao;
    if (prox < 0) prox = imagens.length - 1;
    if (prox >= imagens.length) prox = 0;
    abrir(prox);
  }

  imagens.forEach((img, i) => {
    img.addEventListener("click", () => abrir(i));
    img.style.cursor = "pointer";
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", img.getAttribute("alt") || "Certificado");
    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        abrir(i);
      }
    });
  });

  btnClose.addEventListener("click", fechar);

  btnPrev.addEventListener("click", () => irPara(-1));
  btnNext.addEventListener("click", () => irPara(1));

  // Fecha ao clicar no backdrop (fora da imagem e dos botões)
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) fechar();
  });

  // Fecha com ESC
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("aberto")) {
      fechar();
    }
  });
}

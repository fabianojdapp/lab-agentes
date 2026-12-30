/* ==========================================================================
   Portfólio — João J Silva
   JavaScript mínimo e sem dependências:
   1. Menu de navegação no celular (abrir, fechar, Esc e clique fora)
   2. Sombra discreta no cabeçalho ao rolar a página
   3. Ano atual no rodapé
   ========================================================================== */
(() => {
  'use strict';

  const MENU_LABELS = {
    open: 'Abrir menu de navegação',
    close: 'Fechar menu de navegação',
  };
  const SCROLL_THRESHOLD = 8;

  /* ----------------------------- Menu móvel ----------------------------- */
  const initMobileMenu = () => {
    const toggle = document.querySelector('[data-nav-toggle]');
    const nav = document.getElementById('menu-principal');

    // Sem os elementos necessários, não registra nenhum evento.
    if (!toggle || !nav) {
      return;
    }

    const mobileQuery = window.matchMedia('(max-width: 920px)');
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setMenu = (open, { returnFocus = false } = {}) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? MENU_LABELS.close : MENU_LABELS.open);
      nav.classList.toggle('is-open', open);

      if (returnFocus) {
        toggle.focus();
      }
    };

    const handleToggleClick = () => {
      setMenu(!isOpen());
    };

    // Ao escolher um destino, o menu se fecha sozinho.
    const handleNavClick = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest('a');
      if (link && isOpen()) {
        setMenu(false);
      }
    };

    // Esc fecha o menu e devolve o foco para o botão.
    const handleKeydown = (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setMenu(false, { returnFocus: true });
      }
    };

    // Clique fora do menu (ou do botão) também fecha.
    const handleDocumentClick = (event) => {
      if (!isOpen()) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }

      if (!nav.contains(target) && !toggle.contains(target)) {
        setMenu(false);
      }
    };

    // Se a tela crescer para o layout desktop, o estado móvel é limpo.
    const handleBreakpointChange = (event) => {
      if (!event.matches) {
        setMenu(false);
      }
    };

    const subscribeBreakpointChange = () => {
      if (typeof mobileQuery.addEventListener === 'function') {
        mobileQuery.addEventListener('change', handleBreakpointChange);
      } else if (typeof mobileQuery.addListener === 'function') {
        mobileQuery.addListener(handleBreakpointChange);
      }
    };

    toggle.addEventListener('click', handleToggleClick);
    nav.addEventListener('click', handleNavClick);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('click', handleDocumentClick);
    subscribeBreakpointChange();
  };

  /* ----------------------- Cabeçalho ao rolar --------------------------- */
  const initHeaderScroll = () => {
    const header = document.querySelector('[data-header]');

    if (!header) {
      return;
    }

    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > SCROLL_THRESHOLD);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  };

  /* ----------------------------- Rodapé -------------------------------- */
  const initFooterYear = () => {
    const yearElements = document.querySelectorAll('[data-year]');
    const currentYear = String(new Date().getFullYear());

    yearElements.forEach((element) => {
      element.textContent = currentYear;
    });
  };

  initMobileMenu();
  initHeaderScroll();
  initFooterYear();
})();

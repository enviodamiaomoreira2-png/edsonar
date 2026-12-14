(() => {
  const assets = window.EDSON_ASSETS || {};
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const mediaList = document.getElementById('mediaTrack');
  const portfolio = assets.portfolio || [];

  function setImage(elementId, url) {
    const element = document.getElementById(elementId);
    if (element && url) element.src = url;
  }

  setImage('brandLogo', assets.logo);
  setImage('footerLogo', assets.logo);
  setImage('heroPhoto', assets.city);

  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon && assets.favicon) favicon.href = assets.favicon;

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function renderPortfolio() {
    if (!mediaList || portfolio.length === 0) return;

    let photoNumber = 0;
    let videoNumber = 0;
    mediaList.innerHTML = portfolio.map((item) => {
      if (item.type === 'video') {
        videoNumber += 1;
        return `
          <figure class="media-card media-card--video" role="listitem">
            <video controls playsinline preload="none" poster="${escapeHtml(item.poster || '')}" aria-label="Vídeo ${videoNumber} de um serviço da Edson Ar-Condicionado">
              <source src="${escapeHtml(item.src)}" type="video/mp4">
              Seu navegador não reproduz este vídeo.
            </video>
            <span class="play-badge" aria-hidden="true">▶</span>
            <figcaption><span>Bastidores do serviço</span><span>VÍDEO ${String(videoNumber).padStart(2, '0')}</span></figcaption>
          </figure>`;
      }

      photoNumber += 1;
      return `
        <figure class="media-card" role="listitem">
          <img src="${escapeHtml(item.src)}" alt="Foto de um atendimento da Edson Ar-Condicionado em Ourinhos" loading="lazy">
          <figcaption><span>Atendimento Edson</span><span>FOTO ${String(photoNumber).padStart(2, '0')}</span></figcaption>
        </figure>`;
    }).join('');
  }

  function closeMenu(returnFocus = false) {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
    mainNav?.classList.remove('is-open');
    if (returnFocus) menuToggle?.focus();
  }

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mainNav?.classList.toggle('is-open', open);
  });

  mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('click', (event) => {
    if (mainNav?.classList.contains('is-open') && !header?.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav?.classList.contains('is-open')) closeMenu(true);
  });

  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        mainNav?.querySelectorAll('a').forEach((link) => {
          link.classList.toggle('is-active', link.hash === `#${activeId}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  renderPortfolio();
})();

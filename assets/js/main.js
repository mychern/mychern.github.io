(function () {
  const sections = ['about', 'research', 'teaching', 'work', 'awards', 'misc'];
  const navItems = {};
  sections.forEach(id => {
    const link = document.querySelector(`.nav-item a[href="#${id}"]`);
    if (link) navItems[id] = link.parentElement;
  });

  // Phone view: expose the floating panel's height so CSS scroll-padding-top can keep
  // anchor jumps below it (the height varies with how the tabs wrap).
  const sidebarEl = document.querySelector('.sidebar');
  const phoneView = window.matchMedia('(max-width: 680px)');
  function setPanelHeight() {
    if (!sidebarEl) return;
    document.documentElement.style.setProperty('--panel-h', sidebarEl.offsetHeight + 'px');
  }
  setPanelHeight();
  window.addEventListener('load', setPanelHeight);
  window.addEventListener('resize', setPanelHeight);

  function updateActive() {
    const nearBottom = (window.innerHeight + window.scrollY) >= document.body.scrollHeight - window.innerHeight * 0.1;
    if (nearBottom) {
      sections.forEach(id => navItems[id] && navItems[id].classList.remove('active-nav-item'));
      if (navItems['misc']) navItems['misc'].classList.add('active-nav-item');
      return;
    }
    // In phone view a section counts as current once its heading passes under the panel.
    const threshold = phoneView.matches && sidebarEl ? sidebarEl.getBoundingClientRect().bottom + 12 : 80;
    let current = sections[0];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= threshold) {
        current = id;
      }
    }
    sections.forEach(id => navItems[id] && navItems[id].classList.remove('active-nav-item'));
    if (navItems[current]) navItems[current].classList.add('active-nav-item');
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();

  // Add anchor links to all h2/h3 with ids
  document.querySelectorAll('h2[id], h3[id]').forEach(heading => {
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.className = 'anchor-link';
    link.textContent = '#';
    link.title = 'Copy link to this section';
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const url = 'https://mychern.github.io/#' + heading.id;
      navigator.clipboard.writeText(url);
      history.replaceState(null, '', '#' + heading.id);
    });
    heading.appendChild(link);
  });

  // Number each .pub-list in reverse (bottom = 1) with a clickable badge.
  // The badge links wherever the title links, or reuses its [data-popup].
  document.querySelectorAll('.pub-list').forEach(list => {
    const papers = list.querySelectorAll(':scope > .paper');
    const total = papers.length;
    papers.forEach((paper, i) => {
      const titleLink = paper.querySelector('.title a');
      const badge = document.createElement('a');
      badge.className = 'paper-num';
      badge.textContent = total - i;
      if (titleLink && titleLink.dataset.popup) {
        badge.href = '#';
        badge.dataset.popup = titleLink.dataset.popup;
        badge.setAttribute('aria-label', titleLink.dataset.popup);
      } else if (titleLink && titleLink.getAttribute('href')) {
        badge.href = titleLink.getAttribute('href');
        if (titleLink.target) badge.target = titleLink.target;
        badge.rel = 'noopener';
        badge.setAttribute('aria-label', 'Open paper' + (titleLink.target === '_blank' ? ' (new tab)' : ''));
      }
      paper.insertBefore(badge, paper.firstChild);
    });
  });

  // Modular popup modal: [data-popup] opens it; backdrop / × / Esc closes
  const modal = document.getElementById('popup-modal');
  if (modal) {
    const textEl = modal.querySelector('.modal-text');
    const closeBtn = modal.querySelector('.modal-close');
    const openModal = msg => { textEl.textContent = msg; modal.hidden = false; };
    const closeModal = () => { modal.hidden = true; };
    document.addEventListener('click', e => {
      const trigger = e.target.closest('[data-popup]');
      if (trigger) { e.preventDefault(); openModal(trigger.getAttribute('data-popup')); }
    });
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    closeBtn.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  }
})();


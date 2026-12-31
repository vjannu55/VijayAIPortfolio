(() => {
  const html = document.documentElement;
  const theme = document.querySelector('#theme-toggle');
  const symbol = document.querySelector('#theme-symbol');
  function setTheme(value) {
    html.dataset.theme = value;
    symbol.textContent = value === 'dark' ? '☀' : '☾';
    theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#101a29' : '#f5f8fc';
  }
  try { const stored = localStorage.getItem('vijay-portfolio-theme'); if (stored === 'light' || stored === 'dark') setTheme(stored); } catch {}
  theme.addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('vijay-portfolio-theme', next); } catch {}
  });
  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('.mobile-toggle');
  function closeNav() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation'); }
  toggle.addEventListener('click',() => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
  document.addEventListener('keydown', event => { if(event.key === 'Escape' && nav.classList.contains('open')) { closeNav(); toggle.focus(); } });
  const chips = [...document.querySelectorAll('.filter')];
  const items = [...document.querySelectorAll('#project-grid [data-category]')];
  const status = document.querySelector('#filter-status');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(other => { const active = other === chip; other.classList.toggle('active', active); other.setAttribute('aria-pressed', String(active)); });
    const chosen = chip.dataset.filter;
    let count = 0;
    items.forEach(item => {
      const visible = chosen === 'all' || item.dataset.category === chosen;
      item.hidden = !visible;
      if (visible && item.matches('article')) count++;
    });
    status.textContent = 'Showing ' + count + ' projects';
  }));
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          links.forEach(link => link.removeAttribute('aria-current'));
          const link = links.find(link => link.hash === '#' + entry.target.id);
          if(link) link.setAttribute('aria-current','location');
        }
      });
    },{rootMargin:'-25% 0px -55% 0px',threshold:0});
    links.forEach(link => { const section = document.getElementById(link.hash.slice(1)); if(section) observer.observe(section); });
  }
  const copy = document.querySelector('#copy-email');
  const feedback = document.querySelector('#copy-feedback');
  copy.addEventListener('click',async () => {
    const email = 'vijay.automationminds@gmail.com';
    try { await navigator.clipboard.writeText(email); feedback.textContent = 'Email address copied.'; }
    catch { feedback.textContent = 'Copy this address: ' + email; }
  });
})();

// Track section positions rather than visibility percentages of long sections.
(() => {
  const navbar = document.getElementById('navbar');
  const entries = [...navbar.querySelectorAll('.nav-link[href^="#"]')]
    .map(link => ({ link, section: document.querySelector(link.hash) }))
    .filter(entry => entry.section);
  let pending = false;

  function update() {
    pending = false;
    const boundary = navbar.getBoundingClientRect().bottom + 24;
    let current = entries[0];
    for (const entry of entries) {
      if (entry.section.getBoundingClientRect().top <= boundary) current = entry;
    }
    // Short final sections may never reach the navbar before the page ends.
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = entries[entries.length - 1];
    }
    for (const { link } of entries) {
      const active = link === current.link;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function scheduleUpdate() {
    if (!pending) {
      pending = true;
      setTimeout(update, 16);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.getElementById('main'));
  scheduleUpdate();
})();

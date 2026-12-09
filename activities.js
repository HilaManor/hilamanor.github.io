(() => {
  const card = document.querySelector('.awards-card');
  const button = card.querySelector('.awards-toggle');
  const service = document.querySelector('[aria-labelledby="service-title"]');

  function matchServiceHeight() {
    card.style.setProperty('--awards-card-height', `${service.getBoundingClientRect().height}px`);
  }

  function setExpanded(expanded) {
    card.classList.toggle('awards-collapsed', !expanded);
    button.setAttribute('aria-expanded', String(expanded));
    button.hidden = false;
    button.setAttribute('aria-label', expanded ? 'Collapse awards' : 'Expand all awards');
  }

  matchServiceHeight();
  new ResizeObserver(matchServiceHeight).observe(service);
  setExpanded(false);
  button.addEventListener('click', () => {
    setExpanded(button.getAttribute('aria-expanded') !== 'true');
  });
})();

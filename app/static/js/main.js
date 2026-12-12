(() => {

  // This brand experience is intentionally light-theme only.
  document.body.dataset.theme = 'light';
  try { localStorage.setItem('samreddhe-theme', 'light'); } catch (_) {}

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('.flash').forEach(el => setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .5s'; }, 6000));

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Count-up proof points.
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = Number(el.dataset.count); const suffix = el.dataset.suffix || '';
    let started = false;
    const run = () => {
      if (started) return; started = true;
      const duration = 1300, start = performance.now();
      const frame = now => { const p = Math.min((now - start) / duration, 1); const value = Math.floor(target * (1 - Math.pow(1 - p, 3))); el.textContent = value.toLocaleString('en-IN') + suffix; if (p < 1) requestAnimationFrame(frame); };
      requestAnimationFrame(frame);
    };
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(entries => { if (entries[0].isIntersecting) { run(); io.disconnect(); } }); io.observe(el); } else run();
  });


  // Hero rotating phrase: fixed welcome text plus a gentle typewriter cycle.
  const rotating = document.querySelector('.hero-rotating');
  if (rotating && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const phrases = (rotating.dataset.rotate || '').split('|').filter(Boolean);
    if (phrases.length) {
      let phraseIndex = 0, charIndex = phrases[0].length, deleting = true;
      const tick = () => {
        const phrase = phrases[phraseIndex];
        if (deleting) {
          charIndex = Math.max(0, charIndex - 1);
          rotating.textContent = phrase.slice(0, charIndex);
          if (charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
          window.setTimeout(tick, 34);
        } else {
          const next = phrases[phraseIndex];
          charIndex = Math.min(next.length, charIndex + 1);
          rotating.textContent = next.slice(0, charIndex);
          if (charIndex === next.length) { deleting = true; window.setTimeout(tick, 1700); }
          else window.setTimeout(tick, 58);
        }
      };
      window.setTimeout(tick, 1700);
    }
  }

  // Review carousel controls.
  const track = document.getElementById('reviewTrack');
  const prev = document.getElementById('prevReview'); const next = document.getElementById('nextReview');
  if (track && prev && next) {
    const move = dir => track.scrollBy({ left: dir * Math.max(260, track.clientWidth * .75), behavior: 'smooth' });
    prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
  }

  // Live countdown to the date selected by the visitor (not an availability promise).
  const dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    const today = new Date(); const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localToday;
    const ids = ['days', 'hours', 'minutes', 'seconds'];
    const updateCountdown = () => {
      if (!dateInput.value) { ids.forEach(id => { const node = document.getElementById(id); if (node) node.textContent = '--'; }); return; }
      const target = new Date(dateInput.value + 'T09:00:00'); let diff = Math.max(0, target.getTime() - Date.now());
      const values = [Math.floor(diff / 86400000), Math.floor(diff % 86400000 / 3600000), Math.floor(diff % 3600000 / 60000), Math.floor(diff % 60000 / 1000)];
      ids.forEach((id, i) => { const node = document.getElementById(id); if (node) node.textContent = String(values[i]).padStart(2, '0'); });
    };
    dateInput.addEventListener('change', updateCountdown); updateCountdown(); setInterval(updateCountdown, 1000);
  }

})();

(() => {
  'use strict';

  // Show the branded intro on each page load; visitors can dismiss it early.
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const welcomeEnter = document.getElementById('welcome-enter');
  let welcomeTimeout;
  const closeWelcome = () => {
    if (!welcomeOverlay || welcomeOverlay.classList.contains('is-closing')) return;
    window.clearTimeout(welcomeTimeout);
    welcomeOverlay.classList.add('is-closing');
    document.body.classList.remove('welcome-active');
    document.removeEventListener('keydown', onWelcomeKeydown);
    window.setTimeout(() => welcomeOverlay.remove(), 600);
  };
  const onWelcomeKeydown = event => { if (event.key === 'Escape') closeWelcome(); };
  if (welcomeOverlay) {
    welcomeEnter?.addEventListener('click', closeWelcome);
    document.addEventListener('keydown', onWelcomeKeydown);
    welcomeEnter?.focus({ preventScroll: true });
    welcomeTimeout = window.setTimeout(closeWelcome, 5000);
  }

  const readPreference = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const savePreference = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* Browser storage is optional. */ }
  };

  // Theme toggle respects the operating system until the visitor picks a preference.
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = readPreference('portfolio-theme');
  let theme = savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const applyTheme = () => {
    if (theme === 'light') document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`);
    themeToggle.innerHTML = `<span aria-hidden="true">${theme === 'light' ? '☾' : '☼'}</span>`;
  };
  applyTheme();
  themeToggle.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    applyTheme();
    savePreference('portfolio-theme', theme);
  });

  // Responsive navigation closes after selection, outside click, or Escape.
  const menuToggle = document.getElementById('menu-toggle');
  const navPanel = document.getElementById('nav-links');
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    navPanel.classList.remove('is-open');
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navPanel.classList.toggle('is-open', open);
  });
  navPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => {
    if (navPanel.classList.contains('is-open') && !event.target.closest('.nav')) closeMenu();
  });

  // Typing sounds are optional and only load after a visitor turns them on.
  const soundToggle = document.getElementById('sound-toggle');
  const soundLabel = soundToggle.querySelector('.sound-label');
  const soundFiles = ['type1.mp3', 'type2.mp3', 'type3.mp3'];
  let soundEnabled = readPreference('portfolio-typing-sound') === 'on';
  let sounds = [];
  let lastSoundAt = 0;
  const updateSoundButton = () => {
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundToggle.setAttribute('aria-label', `${soundEnabled ? 'Disable' : 'Enable'} typing sounds`);
    soundToggle.title = `${soundEnabled ? 'Disable' : 'Enable'} typing sounds`;
    soundLabel.textContent = `Sound ${soundEnabled ? 'on' : 'off'}`;
  };
  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled && sounds.length === 0) {
      sounds = soundFiles.map(src => {
        const audio = new Audio(src);
        audio.preload = 'none';
        audio.volume = 0.16;
        audio.load();
        return audio;
      });
    }
    updateSoundButton();
    savePreference('portfolio-typing-sound', soundEnabled ? 'on' : 'off');
  });
  updateSoundButton();
  const playKeySound = () => {
    const now = performance.now();
    if (!soundEnabled || now - lastSoundAt < 75 || sounds.length === 0) return;
    lastSoundAt = now;
    const audio = sounds[Math.floor(Math.random() * sounds.length)];
    audio.pause();
    audio.currentTime = 0;
    audio.playbackRate = 0.94 + Math.random() * 0.12;
    audio.volume = 0.12 + Math.random() * 0.07;
    audio.play().catch(() => {});
  };

  // Natural typing rhythm, with reduced-motion support.
  const typingTarget = document.getElementById('typing-text');
  const phrases = ['Web development', 'React interfaces', 'connected devices', 'ideas worth building'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) typingTarget.textContent = phrases[0];
  else {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = false;
    const typeNext = () => {
      const phrase = phrases[phraseIndex];
      if (!deleting && charIndex < phrase.length) {
        if (phrase[charIndex] !== ' ') playKeySound();
        charIndex += 1;
        typingTarget.textContent = phrase.slice(0, charIndex);
        setTimeout(typeNext, 82 + Math.random() * 48 + (phrase[charIndex - 1] === ' ' ? 100 : 0));
      } else if (!deleting) {
        deleting = true;
        setTimeout(typeNext, 1450);
      } else if (charIndex > 0) {
        charIndex -= 1;
        typingTarget.textContent = phrase.slice(0, charIndex);
        setTimeout(typeNext, 42 + Math.random() * 26);
      } else {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeNext, 380);
      }
    };
    setTimeout(typeNext, 700);
  }

  // Reveal page elements when they enter the viewport.
  const revealItems = document.querySelectorAll('.section-label, .about-content, .section-heading, .filter-row, .project-card, .skill-group, .timeline-item, .contact-card');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-ready');
    revealItems.forEach(item => item.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    revealItems.forEach(item => observer.observe(item));
  }

  // Project filters update visibility and accessible selected state.
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  }));

  // Scroll progress is updated once per animation frame.
  const progress = document.querySelector('.scroll-progress');
  let scrollQueued = false;
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${total > 0 ? window.scrollY / total * 100 : 0}%`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();
  document.getElementById('year').textContent = new Date().getFullYear();
})();

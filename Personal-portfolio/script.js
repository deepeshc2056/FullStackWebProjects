/* ===============================
   1. GLOBAL CONFIGURATIONS
================================ */
// INITIALIZE EMAILJS
(function () {
  if (typeof emailjs !== 'undefined') {
    // IMPORTANT: Replace "YOUR_PUBLIC_KEY" with your actual key from EmailJS dashboard
    emailjs.init("YOUR_PUBLIC_KEY");
  }
})();

// PRELOAD TYPING SOUNDS
const typingSounds = [
  new Audio('type1.mp3'),
  new Audio('type2.mp3'),
  new Audio('type3.mp3')
];
typingSounds.forEach(sound => sound.load());

/* ===============================
   2. TYPING ANIMATION & SOUND
================================ */
const typingText = document.getElementById('typing-text');
const words = ["Deepesh Chaudhary", "Aspiring IT Enthusiast", "Web Developer", "IoT Explorer", "React Developer"];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingSpeed = 100;
const deletingSpeed = 60;
const pauseAfterTyping = 1200;
const pauseAfterDeleting = 400;

function playTypingSound() {
  if (!document.body.classList.contains('mute-sound')) {
    const sound = typingSounds[Math.floor(Math.random() * typingSounds.length)];
    sound.currentTime = 0;
    // Slight random pitch shift for realism
    sound.playbackRate = 0.9 + Math.random() * 0.2;
    sound.play().catch(() => {
      /* Audio usually blocked until first user click */
    });
  }
}

function typeEffect() {
  const currentWord = words[wordIndex];

  // aria-live in HTML will announce this update for accessibility
  typingText.textContent = currentWord.substring(0, charIndex) + '|';

  if (!isDeleting) {
    if (charIndex < currentWord.length) {
      if (currentWord[charIndex] !== ' ') playTypingSound();
      charIndex++;
      const delay = currentWord[charIndex - 1] === ' ' ? typingSpeed + 200 : typingSpeed + Math.random() * 50;
      setTimeout(typeEffect, delay);
    } else {
      isDeleting = true;
      setTimeout(typeEffect, pauseAfterTyping);
    }
  } else {
    if (charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, deletingSpeed + Math.random() * 30);
    } else {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, pauseAfterDeleting);
    }
  }
}

/* ===============================
   3. SCROLL OBSERVERS (FADE-IN & SKILLS)
================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // If it's a skill bar, animate the width
      if (entry.target.classList.contains('progress')) {
        const bar = entry.target;
        const skillLevels = {
          html: '90%', css: '80%', js: '70%',
          react: '75%', node: '65%', mongo: '60%', iot: '70%'
        };

        Object.keys(skillLevels).forEach(skill => {
          if (bar.classList.contains(skill)) {
            bar.style.width = skillLevels[skill];
          }
        });
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-in, .progress').forEach(el => revealObserver.observe(el));

/* ===============================
   4. NAVIGATION & ACTIVE STATES
================================ */
const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section');

// Smooth scroll for nav links
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Highlight nav link based on scroll position
const observerNav = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active-section', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(section => observerNav.observe(section));
/* Mobile Menu */
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-links');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    menuToggle.textContent = navMenu.classList.contains('show') ? '✕' : '☰';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
      menuToggle.textContent = '☰';
    });
  });
}

/* ===============================
   5. THEME & DARK MODE ENGINE
================================ */
const darkModeToggle = document.getElementById('darkModeToggle');

// Check saved preference
if (localStorage.getItem('dark-mode') === 'enabled') {
  document.body.classList.add('dark-mode');
  darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  darkModeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('dark-mode', isDark ? 'enabled' : 'disabled');
});

// Primary Color Selector
document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.dataset.color;
    document.documentElement.style.setProperty('--primary-color', color);
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // Save color choice
    localStorage.setItem('selected-theme-color', color);
  });
});

// Load saved color on start
const savedColor = localStorage.getItem('selected-theme-color');
if (savedColor) {
  document.documentElement.style.setProperty('--primary-color', savedColor);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    if (btn.dataset.color === savedColor) btn.classList.add('active');
    else btn.classList.remove('active');
  });
}

/* ===============================
   6. PROJECT FILTERS & MODAL
================================ */

/* ---------- Project Filtering ---------- */

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    // Remove active class from previous button
    document.querySelector('.filter-btn.active')?.classList.remove('active');

    // Set active button
    button.classList.add('active');

    const selectedFilter = button.dataset.filter;

    projectCards.forEach(card => {

      const category = card.dataset.category;

      if (selectedFilter === 'all' || category === selectedFilter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }

    });

  });

});


/* ---------- Project Modal ---------- */

const projectLinks = document.querySelectorAll('.project-link');

projectLinks.forEach(link => {

  link.addEventListener('click', event => {

    event.preventDefault();

    // Prevent opening multiple modals
    if (document.querySelector('.project-modal')) return;

    const card = link.closest('.project-card');

    const title = card.querySelector('h3').textContent;
    const description = card.querySelector('p').textContent;

    // Optional live project URL
    const projectURL = link.dataset.url || '#';

    const modal = document.createElement('div');

    modal.className = 'project-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    modal.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,.85);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 2000;
      padding: 20px;
    `;

    modal.innerHTML = `
      <div style="
          background: var(--card-bg);
          color: var(--text-color);
          max-width: 500px;
          width: 100%;
          border-radius: 15px;
          padding: 2rem;
          position: relative;
          border: 2px solid var(--primary-color);
          box-shadow: 0 15px 40px rgba(0,0,0,.35);
      ">

        <button
          class="close-modal"
          aria-label="Close Modal"
          style="
            position:absolute;
            top:10px;
            right:15px;
            background:none;
            border:none;
            font-size:2rem;
            cursor:pointer;
            color:var(--primary-color);
          ">
          &times;
        </button>

        <h3 style="margin-bottom:1rem;color:var(--primary-color);">
          ${title}
        </h3>

        <p style="margin-bottom:1.5rem;">
          ${description}
        </p>

        <a href="${projectURL}"
           target="_blank"
           rel="noopener noreferrer"
           class="btn"
           style="
              display:block;
              text-align:center;
              width:100%;
           ">
           Visit Live Site
        </a>

      </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';


    /* ---------- Close Function ---------- */

    const closeModal = () => {

      document.body.style.overflow = '';

      document.removeEventListener('keydown', escHandler);

      modal.remove();

    };


    /* ---------- Escape Key ---------- */

    const escHandler = (event) => {

      if (event.key === 'Escape') {
        closeModal();
      }

    };

    document.addEventListener('keydown', escHandler);


    /* ---------- Close Button ---------- */

    modal.querySelector('.close-modal')
      .addEventListener('click', closeModal);


    /* ---------- Click Outside ---------- */

    modal.addEventListener('click', event => {

      if (event.target === modal) {
        closeModal();
      }

    });

  });

});

/* ===============================
   7. BACK TO TOP & FORM HANDLING
================================ */

// Create Back-to-Top Button
const backToTopBtn = document.createElement('button');
backToTopBtn.id = 'backToTop';
backToTopBtn.innerHTML = '↑';
backToTopBtn.setAttribute('aria-label', 'Back to Top');

backToTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 55px;
  height: 55px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.5rem;
  background: var(--primary-color);
  color: #fff;
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
  transition: all 0.3s ease;
  opacity: 0;
  pointer-events: none;
  z-index: 999;
`;

document.body.appendChild(backToTopBtn);

// Show / Hide Back-to-Top Button
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTopBtn.style.opacity = '1';
    backToTopBtn.style.pointerEvents = 'auto';
  } else {
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.pointerEvents = 'none';
  }
});

// Smooth Scroll to Top
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

/* ===============================
   CONTACT FORM (EmailJS)
================================ */

const contactForm = document.getElementById('contactForm');

if (contactForm && typeof emailjs !== 'undefined') {

  contactForm.addEventListener('submit', function (e) {

    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Replace these with your EmailJS credentials
    emailjs.sendForm(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      this
    )

    .then(() => {

      submitBtn.textContent = 'Message Sent!';
      submitBtn.style.background = 'var(--green-color)';

      contactForm.reset();

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);

    })

    .catch(error => {

      console.error('EmailJS Error:', error);

      submitBtn.textContent = 'Failed to Send';

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 3000);

    });

  });

}

/* ===============================
   8. STARTUP
================================ */
window.addEventListener('DOMContentLoaded', () => {
  if (typingText) typeEffect();
});
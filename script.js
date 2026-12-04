// ============================================================
// QUICK PERSONAL BRAND SETTINGS
// Edit the values in this section to personalize your portfolio.
// Keep email blank or URLs empty until you are ready to publish them.
// ============================================================
const portfolioProfile = {
  fullName: 'Srujan',          // Portfolio display name
  initials: 'S',              // Your display initials
  role: 'AI & Technology Enthusiast',
  description: "I'm Srujan. A curious mind, an aspiring AI engineer, and a technology enthusiast building ideas into reality.",
  email: 'srujansru077@gmail.com',
  github: 'https://github.com/srujansru077-a11y',
  linkedin: 'https://www.linkedin.com/in/srujan-sru-883b98383' // Public profile URL
};

function applyPortfolioProfile() {
  const nameParts = portfolioProfile.fullName.trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts.length > 1 ? nameParts[0] : '';
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : (nameParts[0] || 'NAME');
  const initials = portfolioProfile.initials || firstName.charAt(0) || 'S';

  document.querySelectorAll('[data-initials]').forEach((element) => { element.textContent = initials; });
  document.querySelectorAll('[data-full-name]').forEach((element) => { element.textContent = portfolioProfile.fullName; });
  const profileName = document.getElementById('profileName');
  const profileRole = document.getElementById('profileRole');
  const heroFirst = document.getElementById('heroNameFirst');
  const heroLast = document.getElementById('heroNameLast');
  const heroDescription = document.getElementById('heroDescription');
  if (profileName) profileName.textContent = portfolioProfile.fullName;
  if (profileRole) profileRole.textContent = portfolioProfile.role;
  if (heroFirst) heroFirst.textContent = firstName;
  if (heroLast) heroLast.textContent = lastName;
  if (heroDescription) heroDescription.textContent = portfolioProfile.description;
  document.title = `${portfolioProfile.fullName} | Digital Portfolio`;
  const socialTitle = document.querySelector('meta[property="og:title"]');
  const socialDescription = document.querySelector('meta[property="og:description"]');
  if (socialTitle) socialTitle.setAttribute('content', document.title);
  if (socialDescription) socialDescription.setAttribute('content', portfolioProfile.description);

  setContactLink('emailLink', 'emailLabel', portfolioProfile.email, portfolioProfile.email ? portfolioProfile.email : 'Details coming soon', 'mailto:');
  setContactLink('githubLink', 'githubLabel', portfolioProfile.github, portfolioProfile.github ? 'View GitHub profile' : 'Profile link coming soon');
  setContactLink('linkedinLink', 'linkedinLabel', portfolioProfile.linkedin, portfolioProfile.linkedin ? 'View LinkedIn profile' : 'Profile link coming soon');
}

function setContactLink(linkId, labelId, value, label, prefix = '') {
  const link = document.getElementById(linkId);
  const labelElement = document.getElementById(labelId);
  if (!link || !labelElement) return;
  labelElement.textContent = label;
  if (value) {
    link.href = prefix ? `${prefix}${value}` : value;
    link.target = prefix ? '_self' : '_blank';
    link.rel = prefix ? '' : 'noopener noreferrer';
    link.classList.remove('is-disabled');
    link.setAttribute('aria-label', `${label} (opens contact link)`);
  } else {
    link.href = '#contact';
    link.removeAttribute('target');
    link.classList.add('is-disabled');
    link.setAttribute('aria-disabled', 'true');
  }
}

applyPortfolioProfile();
const yearElement = document.getElementById('currentYear');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const profileButton = document.getElementById('profileButton');
const enterButton = document.getElementById('enterButton');
const intro = document.getElementById('intro');
const home = document.getElementById('home');
const backButton = document.getElementById('backButton');
const backToTop = document.getElementById('backToTop');
const progressBar = document.querySelector('#readingProgress span');

profileButton.addEventListener('click', () => {
  profileButton.classList.toggle('selected');
});

enterButton.addEventListener('click', () => {
  intro.classList.add('hidden');
  home.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  observeRevealElements();
  updateScrollEffects();
});

backButton.addEventListener('click', () => {
  home.classList.add('hidden');
  intro.classList.remove('hidden');
  profileButton.classList.remove('selected');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateScrollEffects() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 450 && !home.classList.contains('hidden'));
}

window.addEventListener('scroll', updateScrollEffects, { passive: true });
window.addEventListener('resize', updateScrollEffects);

function observeRevealElements() {
  const revealTargets = document.querySelectorAll(
    '.section-heading, .about-card, .skill-card, .project-card, .achievement-card, .contact-message, .contact-channel'
  );

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`);
    revealObserver.observe(element);
  });
}

// Subtle pointer tilt on larger screens; touch devices keep a steady layout.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.project-card, .achievement-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${-y * 3}deg`);
      card.style.setProperty('--tilt-y', `${x * 3}deg`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
  });
}


// Stage 9 — keep the navigation indicator in sync with the visible section.
const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const trackedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && trackedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-22% 0px -62% 0px', threshold: 0 });
  trackedSections.forEach((section) => sectionObserver.observe(section));
}

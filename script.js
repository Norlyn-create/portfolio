const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Click-to-zoom for portfolio work images
const workSection = document.querySelector('#work');
if (workSection) {
  const lightbox = document.createElement('div');
  lightbox.className = 'work-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Enlarged portfolio work sample');
  lightbox.innerHTML = '<button class="work-lightbox-close" type="button" aria-label="Close enlarged image">×</button><img alt=""><p class="work-lightbox-caption"></p>';
  document.body.appendChild(lightbox);
  const enlargedImage = lightbox.querySelector('img');
  const caption = lightbox.querySelector('.work-lightbox-caption');
  const closeButton = lightbox.querySelector('.work-lightbox-close');
  let lastFocusedElement = null;

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    enlargedImage.removeAttribute('src');
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  workSection.querySelectorAll('.work-grid img').forEach(image => {
    image.addEventListener('click', () => {
      if (image.closest('.website-preview-link')) return;
      lastFocusedElement = image;
      enlargedImage.src = image.currentSrc || image.src;
      enlargedImage.alt = image.alt || 'Portfolio work sample';
      caption.textContent = image.alt || 'Portfolio work sample';
      lightbox.classList.add('is-open');
      document.body.classList.add('lightbox-open');
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
}

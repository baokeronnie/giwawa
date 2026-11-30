const header = document.querySelector('#header');
const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('nav');
const slides = [...document.querySelectorAll('.slide')];
const currentCount = document.querySelector('#count');
const totalCount = document.querySelector('#total');
const modal = document.querySelector('#modal');
const modalImage = modal.querySelector('img');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let currentSlide = 0;
let slideshowTimer;

function updateSlide(nextIndex) {
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].setAttribute('aria-hidden', 'true');

  currentSlide = (nextIndex + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  slides[currentSlide].setAttribute('aria-hidden', 'false');
  currentCount.textContent = String(currentSlide + 1).padStart(2, '0');
}

function stopSlideshow() {
  window.clearInterval(slideshowTimer);
}

function startSlideshow() {
  stopSlideshow();
  if (slides.length > 1 && !reducedMotion.matches) {
    slideshowTimer = window.setInterval(() => {
      updateSlide(currentSlide + 1);
    }, 5000);
  }
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});

totalCount.textContent = String(slides.length).padStart(2, '0');
document.querySelector('#prev').addEventListener('click', () => {
  updateSlide(currentSlide - 1);
  startSlideshow();
});
document.querySelector('#next').addEventListener('click', () => {
  updateSlide(currentSlide + 1);
  startSlideshow();
});

const slider = document.querySelector('.slider');
slider.addEventListener('mouseenter', stopSlideshow);
slider.addEventListener('mouseleave', startSlideshow);
slider.addEventListener('focusin', stopSlideshow);
slider.addEventListener('focusout', (event) => {
  if (!slider.contains(event.relatedTarget)) {
    startSlideshow();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopSlideshow();
  } else {
    startSlideshow();
  }
});

reducedMotion.addEventListener('change', startSlideshow);
startSlideshow();

document.querySelectorAll('.photo').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    modalImage.src = button.dataset.full;
    modalImage.alt = image.alt;
    modal.showModal();
  });
});

document.querySelector('#close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

const form = document.querySelector('#form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) {
    return;
  }

  const formData = new FormData(form);
  const subject = `Event inquiry: ${formData.get('type')} - ${formData.get('name')}`;
  const body = [
    `Name: ${formData.get('name')}`,
    `Email / phone: ${formData.get('contact')}`,
    `Event type: ${formData.get('type')}`,
    `Estimated date: ${formData.get('date')}`,
    `Venue / location: ${formData.get('venue')}`,
    `Guest count: ${formData.get('guests') || 'Not specified'}`,
    '',
    `Vision / notes: ${formData.get('notes')}`,
  ].join('\n');

  document.querySelector('#status').textContent = 'Opening your email application...';
  window.location.href = `mailto:enquiries@giwawadecorations.co.bw?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

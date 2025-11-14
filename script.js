
const overlay = document.getElementById('overlay-menu');
const btn = document.querySelector('.menu-btn');
const closeBtn = document.getElementById('close-menu');

btn.addEventListener('click', () => {
  overlay.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
});
let currentIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  const container = document.querySelector('.slides-container');
  const offset = -index * 1000;
  container.style.transform = `translateX(${offset}px)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

// Show first image on load
showSlide(currentIndex);














const offset = -index * 1200;
function showNewSlide(index) {
  const offset = -index * 1200; // ← match new width
  newContainer.style.transform = `translateX(${offset}px)`;
}

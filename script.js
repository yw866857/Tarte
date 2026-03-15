// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
});

// ===== Mobile Menu Toggle =====
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ===== Hero Carousel =====
(() => {
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__dot');
  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function startTimer() { timer = setInterval(next, 5000); }
  function resetTimer() { clearInterval(timer); startTimer(); }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.slide));
      resetTimer();
    });
  });

  startTimer();
})();

// ===== Scroll Reveal =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== Reviews Slider =====
(() => {
  const track = document.getElementById('reviewsTrack');
  const prevBtn = document.querySelector('.reviews__nav--prev');
  const nextBtn = document.querySelector('.reviews__nav--next');
  
  if (!track || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const cards = track.querySelectorAll('.review-card');
  const totalCards = cards.length;
  
  // Calculate cards to show based on window width
  function getCardsToShow() {
    return window.innerWidth <= 640 ? 1 : 3;
  }

  function updateSliderPosition() {
    const cardsToShow = getCardsToShow();
    // Cannot slide past the last visible set
    const maxIndex = Math.max(0, totalCards - cardsToShow);
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const gap = 24; // matches gap in CSS
    // Get width of one card plus gap
    const cardWidth = cards[0].offsetWidth;
    const moveAmount = (cardWidth + gap) * currentIndex;
    
    track.style.transform = `translateX(-${moveAmount}px)`;
  }

  nextBtn.addEventListener('click', () => {
    const cardsToShow = getCardsToShow();
    const maxIndex = Math.max(0, totalCards - cardsToShow);
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateSliderPosition();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSliderPosition();
    }
  });

  // Handle resize to fix position if needed
  window.addEventListener('resize', () => {
    updateSliderPosition();
  });
})();

// ===== Back to Top Button =====
(() => {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;

  // Show or hide the button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // Smooth scroll to top when clicked
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();

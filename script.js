// Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hide');
  }, 2000); // Show preloader for 2 seconds
});

// Scroll Animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');

      // Trigger counter if it's a counter element
      if (entry.target.classList.contains('counter') && !entry.target.classList.contains('counted')) {
        const targetVal = parseInt(entry.target.innerText);
        if (!isNaN(targetVal)) {
          countUp(entry.target, targetVal, 2000);
          entry.target.classList.add('counted');
        }
      }
    }
  });
}, observerOptions);

// Select all elements to animate
const elementsToAnimate = document.querySelectorAll('h1, p, button, img, .home-img, .about-img, .about-list-1 li, .about-list-2 li, .info-home');
elementsToAnimate.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Counter Function
function countUp(element, target, duration) {
  let start = 0;
  const increment = target / (duration / 50);

  // Check if target involves a "+" or "%" symbol
  const originalText = element.innerText;
  const suffix = originalText.includes('+') ? '+' : originalText.includes('%') ? '%' : '';

  const interval = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(interval);
    }
    element.textContent = Math.floor(start) + suffix;
  }, 50);
}




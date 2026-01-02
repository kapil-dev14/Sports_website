// Reveal elements on scroll
const revealElements = document.querySelectorAll(".info-card, .timeline-item");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 50) {
      el.classList.add("reveal");
    }
  });
};
// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (backToTop) {
    backToTop.style.display = window.scrollY > 300 ? "flex" : "none";
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Counter animation for stats
const stats = document.querySelectorAll(".counter");
let statsStarted = false;

function runCounter(counter) {
  counter.innerText = "0";
  const target = +counter.getAttribute("data-target");
  const increment = target / 200;

  const updateCounter = () => {
    const current = +counter.innerText;
    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
}

// Animate counters when section is visible
const statsSection = document.querySelector(".about-stats");
window.addEventListener("scroll", () => {
  if (
    !statsStarted &&
    statsSection.getBoundingClientRect().top < window.innerHeight
  ) {
    stats.forEach(runCounter);
    statsStarted = true;
  }
});

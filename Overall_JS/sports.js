// CARD HOVER TILT
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `rotateY(${x / 20}deg) rotateX(${
      -y / 20
    }deg) scale(1.05)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0) rotateX(0) scale(1)";
  });
});
// Counter animation for mini stats
const miniCounters = document.querySelectorAll(".sport-detail-card .counter");
let miniCountersStarted = false;

function runMiniCounter(counter) {
  counter.innerText = "0";
  const target = +counter.getAttribute("data-target");
  const increment = target / 200;

  const updateCounter = () => {
    const current = +counter.innerText;
    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      counter.classList.add("pop");
      setTimeout(() => counter.classList.remove("pop"), 500);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
}

const sportsDetailsSection = document.querySelector(".sports-details");
window.addEventListener("scroll", () => {
  if (
    !miniCountersStarted &&
    sportsDetailsSection.getBoundingClientRect().top < window.innerHeight
  ) {
    miniCounters.forEach(runMiniCounter);
    miniCountersStarted = true;
  }
});
// TAB SWITCHING
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const sport = btn.getAttribute("data-sport");

    // Activate button
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Show panel
    tabPanels.forEach((panel) => {
      panel.classList.remove("active");
      if (panel.id === sport) panel.classList.add("active");
    });

    // Animate counters in the panel
    const counters = document.querySelectorAll(`#${sport} .counter`);
    counters.forEach((counter) => runMiniCounter(counter));
  });
});

// Counter function reused from previous code
function runMiniCounter(counter) {
  counter.innerText = "0";
  const target = +counter.getAttribute("data-target");
  const increment = target / 200;

  const updateCounter = () => {
    const current = +counter.innerText;
    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      counter.classList.add("pop");
      setTimeout(() => counter.classList.remove("pop"), 500);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
}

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

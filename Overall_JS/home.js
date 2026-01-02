window.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".animate-title");
  const subtitle = document.querySelector(".animate-subtitle");
  const button = document.querySelector(".btn.pulse");

  if (title) title.classList.add("fade-in");
  if (subtitle) setTimeout(() => subtitle.classList.add("fade-in"), 500);
  if (button) setTimeout(() => button.classList.add("fade-in"), 1000);
});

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

// EVENTS CAROUSEL SLIDER

const wrapper = document.querySelector(".events-wrapper");
const slideLeft = document.querySelector(".slide-btn.left");
const slideRight = document.querySelector(".slide-btn.right");

let autoSlideInterval;

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    wrapper.scrollBy({ left: 200, behavior: "smooth" });
  }, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

if (wrapper && slideLeft && slideRight) {
  slideRight.addEventListener("click", () => {
    wrapper.scrollBy({ left: 300, behavior: "smooth" });
  });

  slideLeft.addEventListener("click", () => {
    wrapper.scrollBy({ left: -300, behavior: "smooth" });
  });

  wrapper.addEventListener("mouseenter", stopAutoSlide);
  wrapper.addEventListener("mouseleave", startAutoSlide);

  startAutoSlide();
}

// COUNTER ANIMATION

const counters = document.querySelectorAll(".counter");

const runCounter = (counter) => {
  counter.innerText = "0";
  const updateCounter = () => {
    const target = Number(counter.getAttribute("data-target"));
    const current = Number(counter.innerText);
    const increment = target / 200;

    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`; // math.ceil like near whole number ko lagi.
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
};

const counterSection = document.querySelector("#achievements");
let counterStarted = false;

window.addEventListener("scroll", () => {
  if (
    !counterStarted &&
    counterSection.getBoundingClientRect().top < window.innerHeight
  ) {
    counters.forEach(runCounter);
    counterStarted = true;
  }
});

// COUNTDOWN TIMERS

function startCountdowns() {
  const countdowns = document.querySelectorAll(".countdown");

  countdowns.forEach((cd) => {
    const date = cd.getAttribute("data-date");

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = new Date(date).getTime() - now;

      if (distance < 0) {
        cd.innerHTML = "✅ Event Started!";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      cd.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();
  });
}
startCountdowns();

// SMOOTH SCROLLING

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// CARD HOVER POP / TILT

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
//  for marquee
const marquee = document.querySelector(".marquee-content");
marquee.addEventListener("mouseenter", () => {
  marquee.style.animationPlayState = "paused";
});
marquee.addEventListener("mouseleave", () => {
  marquee.style.animationPlayState = "running";
});

// 1. Create the dark mode toggle button
// const darkmode = document.createElement("button");
// darkmode.classList = "darkbutton";
// darkmode.style.position = "fixed";
// darkmode.style.top = "70px";
// darkmode.style.right = "20px";
// darkmode.style.padding = "10px 20px";
// darkmode.style.borderRadius = "10%";
// darkmode.style.cursor = "pointer";
// document.body.appendChild(darkmode);

// // 2. Initialize button text
// darkmode.innerText = "Dark Mode";

// // 3. Toggle dark mode on click
// darkmode.addEventListener("click", () => {
//   const isDark = document.body.classList.toggle("dark-mode"); // toggle the class
//   darkmode.innerText = isDark ? "Light Mode" : "Dark Mode"; // update button text
// });

// ---------------------
// DARK MODE TOGGLE
// ---------------------
// const darkToggle = document.createElement("button");
// darkToggle.innerText = "🌙 Dark Mode";
// darkToggle.style.position = "fixed";
// darkToggle.style.bottom = "20px";
// darkToggle.style.right = "20px";
// darkToggle.style.padding = "10px 15px";
// darkToggle.style.borderRadius = "8px";
// darkToggle.style.cursor = "pointer";
// darkToggle.style.zIndex = "9999";
// darkToggle.style.background = "#222";
// darkToggle.style.color = "#fff";

// document.body.appendChild(darkToggle);

// darkToggle.addEventListener("click", () => {
//   document.body.classList.toggle("dark-mode");
//   if (document.body.classList.contains("dark-mode")) {
//     darkToggle.innerText = "☀️ Light Mode";
//   } else {
//     darkToggle.innerText = "🌙 Dark Mode";
//   }
// });

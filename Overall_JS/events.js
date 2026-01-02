const filterBtns = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

// access of filter evnts
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    let filter = btn.dataset.filter;
    eventCards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
        card.classList.add("event-card");
      } else {
        card.style.display = "none";
        card.classList.add("event-card");
      }
    });
  });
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
// carousel

const wrapper = document.querySelector(".carousel-wrapper");
const slideLeft = document.querySelector(".carousel-btn.left");
const slideRight = document.querySelector(".carousel-btn.right");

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

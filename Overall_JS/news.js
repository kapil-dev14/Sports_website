// News filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");
const newsCards = document.querySelectorAll(".news-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    newsCards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
// Pause marquee on hover
const marquee = document.querySelector(".marquee-content");
marquee.addEventListener("mouseenter", () => {
  marquee.style.animationPlayState = "paused";
});
marquee.addEventListener("mouseleave", () => {
  marquee.style.animationPlayState = "running";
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

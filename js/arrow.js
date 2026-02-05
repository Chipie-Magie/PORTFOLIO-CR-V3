const arrows = document.querySelector(".arrow-right-prompt");
const section1 = document.querySelector("#cr");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        arrows.style.opacity = "1";
        arrows.style.pointerEvents = "auto";
      } else {
        arrows.style.opacity = "0";
        arrows.style.pointerEvents = "none";
      }
    });
  },
  { threshold: 0.5 }
);

observer.observe(section1);

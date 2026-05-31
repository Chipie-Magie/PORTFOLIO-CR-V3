document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const main = document.querySelector("main");

  header.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      main.scrollTop += e.deltaY;
    },
    { passive: false },
  );

  const sections = document.querySelectorAll("main section");
  const navLinks = document.querySelectorAll("header nav ul li a");

  const sectionColors = {
    cr: "#DFDFDF",
    infos: "#DFDFDF",
    projets: "#DFDFDF",
    contact: "#DFDFDF",
  };

  // === LIEN ACTIF DANS LE HEADER ===

  let currentSectionId = "cr"; // ← ajout : on suit quelle section est visible

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");

          currentSectionId = id; // ← ajout : mise à jour à chaque changement de section

          navLinks.forEach((link) => {
            link.classList.remove("active-link");
            link.style.color = "rgba(100, 150, 255, 0.4)";
          });

          const activeLink = document.querySelector(
            `header nav a[href="#${id}"]`,
          );
          if (activeLink) {
            activeLink.classList.add("active-link");
            activeLink.style.color = sectionColors[id] || "white";
          }
        }
      });
    },
    {
      root: main,
      threshold: 0.6,
    },
  );

  sections.forEach((section) => observer.observe(section));

  // === REFRESH SUR LA SECTION CR (swipe bas mobile) ===

  let touchStartY = 0;

  document.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
  });

  document.addEventListener("touchend", (e) => {
    const delta = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(delta) < 50) return;

    if (currentSectionId === "cr" && delta < -120 && main.scrollTop < 10) {
      location.reload();
    }
    // ← navigation section-par-section supprimée, scroll libre géré par CSS
  });

  // ← main.addEventListener("wheel") supprimé
  // ← scrollToSection supprimée
  // ← isScrolling / currentIndex supprimés
});

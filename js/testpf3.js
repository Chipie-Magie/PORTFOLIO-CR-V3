document.addEventListener("DOMContentLoaded", () => {
  // Le scroll dans le header est renvoyé au main
  const header = document.querySelector("header");
  const main = document.querySelector("main");

  header.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      e.stopPropagation(); // ← empêche la remontée vers le listener document
      main.scrollTop += e.deltaY;
    },
    { passive: false },
  );

  // Fin

  const sections = document.querySelectorAll("main section");
  const navLinks = document.querySelectorAll("header nav ul li a");

  const sectionColors = {
    cr: "#DFDFDF",
    infos: "#DFDFDF",
    projets: "#DFDFDF",
    contact: "#DFDFDF",
  };

  // === LIEN ACTIF DANS LE HEADER ===

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");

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

  // ************************************** PARTIE 2 ***********

  // === SCROLL FLUIDE ENTRE SECTIONS ===

  let isScrolling = false;
  let currentIndex = 0;

  function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    isScrolling = true;
    currentIndex = index;

    // Calcul de la position relative au scroll de main
    const mainRect = main.getBoundingClientRect();
    const sectionRect = sections[index].getBoundingClientRect();
    const targetScrollTop = main.scrollTop + sectionRect.top - mainRect.top;

    // ← scrollTo sur main uniquement, pas scrollIntoView (qui scroll aussi html)
    main.scrollTo({ top: targetScrollTop, behavior: "smooth" });
    setTimeout(() => {
      isScrolling = false;
    }, 900);
  }

  // Swipe mobile
  let touchStartY = 0;

  document.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
  });

  document.addEventListener("touchend", (e) => {
    if (isScrolling) return;
    const delta = touchStartY - e.changedTouches[0].clientY;
    // ignore les petits mouvements
    if (Math.abs(delta) < 50) return;

    // refresh uniquement sur la section CR
    if (sections[currentIndex].id === "cr" && delta < -120) {
      location.reload();
      return;
    }

    // navigation entre les sections
    if (delta > 0) scrollToSection(currentIndex + 1);
    else scrollToSection(currentIndex - 1);
  });

  // Molette desktop
  main.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault(); // bloque le scroll natif de main
      if (isScrolling) return;
      if (e.deltaY > 0) scrollToSection(currentIndex + 1);
      else scrollToSection(currentIndex - 1);
    },
    { passive: false }, // ← nécessaire pour que preventDefault fonctionne
  );
});

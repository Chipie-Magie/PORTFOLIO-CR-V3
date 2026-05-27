lottie.loadAnimation({
  container: document.getElementById("avatar-2d"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "animations/avatar-2d.json",
});

document.addEventListener("DOMContentLoaded", () => {
  const avatar = document.querySelector(".avatar-wrapper");
  const section = document.querySelector(".cr");
  const h1 = section.querySelector("h1");
  const h2 = section.querySelector("h2");
  const h3 = section.querySelector("h3");
  const cta = section.querySelector(".hero-actions");

  const DURATION = 4500;
  const START_DELAY = 400;
  const START_TOP = 2;
  const END_TOP = 55;

  let startTime = null;
  const revealed = { h1: false, h2: false, h3: false, cta: false };

  function getElementTopPercent(el) {
    const sectionRect = section.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    return ((elRect.bottom - sectionRect.top) / sectionRect.height) * 100;
  }

  function revealEl(el) {
    el.classList.add("visible");
  }

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / DURATION, 1);

    // Fade-in de l'astronaute sur les 15 premières % de l'animation
    if (progress < 0.15) {
      avatar.style.opacity = String(progress / 0.15);
    } else {
      avatar.style.opacity = "1";
    }

    const eased = 1 - Math.pow(1 - progress, 3);
    const currentTop = START_TOP + (END_TOP - START_TOP) * eased;
    avatar.style.top = currentTop + "%";

    // h1 et h2 : déclenchés quand l'astronaute passe sous eux
    if (!revealed.h1) {
      if (currentTop > getElementTopPercent(h1)) {
        revealEl(h1);
        revealed.h1 = true;
      }
    }
    if (!revealed.h2) {
      if (currentTop > getElementTopPercent(h2)) {
        revealEl(h2);
        revealed.h2 = true;
      }
    }

    // h3 et CTA : déclenchés à 65% et 80% de la progression
    // (ils sont trop bas pour être atteints géométriquement)
    if (!revealed.h3 && progress > 0.65) {
      revealEl(h3);
      revealed.h3 = true;
    }
    if (!revealed.cta && progress > 0.8) {
      revealEl(cta);
      revealed.cta = true;
    }

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }

  avatar.style.top = START_TOP + "%";
  setTimeout(() => requestAnimationFrame(animate), START_DELAY);
});

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const viewport = carousel.querySelector("[data-carousel-window]");
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const status = carousel.querySelector("[data-carousel-status]");
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const linkedCharacters = carousel.dataset.carouselName
    ? document.querySelectorAll(
        `[data-carousel-character="${carousel.dataset.carouselName}"]`,
      )
    : [];
  let activeIndex = -1;
  let updateFrame = 0;

  const updateActiveSlide = () => {
    updateFrame = 0;
    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    const index = slides.reduce((closest, slide, current) => {
      const currentDistance = Math.abs(
        slide.offsetLeft + slide.offsetWidth / 2 - center,
      );
      const closestDistance = Math.abs(
        slides[closest].offsetLeft + slides[closest].offsetWidth / 2 - center,
      );
      return currentDistance < closestDistance ? current : closest;
    }, 0);

    if (index === activeIndex) {
      return;
    }

    activeIndex = index;
    slides.forEach((slide, current) => {
      slide.classList.toggle("is-current", current === activeIndex);
    });

    const slide = slides[activeIndex];
    status.textContent = `${slide.dataset.caption} · ${activeIndex + 1} / ${slides.length}`;
    linkedCharacters.forEach((element) => {
      element.textContent = slide.dataset.character;
    });
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === slides.length - 1;
  };

  const scheduleUpdate = () => {
    if (!updateFrame) {
      updateFrame = window.requestAnimationFrame(updateActiveSlide);
    }
  };

  viewport.addEventListener("scroll", scheduleUpdate, { passive: true });
  previous.addEventListener("click", () => {
    viewport.scrollTo({
      left: slides[Math.max(0, activeIndex - 1)].offsetLeft,
      behavior: "auto",
    });
  });
  next.addEventListener("click", () => {
    viewport.scrollTo({
      left: slides[Math.min(slides.length - 1, activeIndex + 1)].offsetLeft,
      behavior: "auto",
    });
  });
  window.addEventListener("resize", scheduleUpdate);
  updateActiveSlide();
});

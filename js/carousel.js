document.querySelectorAll(".rencontres__grid--carousel").forEach(carousel => {
  const carouselControls = carousel.previousElementSibling;

  if (carouselControls && carouselControls.classList.contains("rencontres__carousel-controls")) {
    const previousButton = carouselControls.querySelector("[data-carousel-prev]");
    const nextButton = carouselControls.querySelector("[data-carousel-next]");
    const firstCard = carousel.querySelector(".rencontres__card");

    if (previousButton && nextButton && firstCard) {
      const getScrollStep = () => {
        const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
        return firstCard.getBoundingClientRect().width + gap;
      };

      const updateButtons = () => {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        previousButton.disabled = carousel.scrollLeft <= 1;
        nextButton.disabled = carousel.scrollLeft >= maxScroll - 1;
      };

      const scrollByCard = direction => {
        carousel.scrollBy({ left: direction * getScrollStep(), behavior: "auto" });
        updateButtons();
      };

      previousButton.addEventListener("click", () => scrollByCard(-1));
      nextButton.addEventListener("click", () => scrollByCard(1));
      carousel.addEventListener("scroll", updateButtons, { passive: true });
      window.addEventListener("resize", updateButtons);
      carouselControls.hidden = false;
      updateButtons();
    }
  }
});

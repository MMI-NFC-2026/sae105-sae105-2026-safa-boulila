const photos = Array.from(document.querySelectorAll(".fiche-hero img, .image-gallery img"));

if (photos.length) {
  const dialog = document.createElement("dialog");
  dialog.className = "photo-viewer";
  dialog.setAttribute("aria-label", "Visionneuse de photos");
  dialog.innerHTML = `
    <div class="photo-viewer__toolbar">
      <button type="button" data-photo-prev>précédent</button>
      <button type="button" data-photo-next> suivant</button>
      <button type="button" data-photo-close>Fermer</button>
    </div>
    <figure class="photo-viewer__figure">
      <img alt="">
      <figcaption hidden></figcaption>
    </figure>
  `;
  document.body.append(dialog);

  const image = dialog.querySelector(".photo-viewer__figure img");
  const caption = dialog.querySelector(".photo-viewer__figure figcaption");
  const previousButton = dialog.querySelector("[data-photo-prev]");
  const nextButton = dialog.querySelector("[data-photo-next]");
  const closeButton = dialog.querySelector("[data-photo-close]");
  let activeIndex = 0;
  let activeTrigger = null;

  const showPhoto = index => {
    activeIndex = index;
    const photo = photos[activeIndex];
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;

    const photoCaption = photo.closest("figure")?.querySelector("figcaption")?.textContent.trim() || "";
    caption.textContent = photoCaption;
    caption.hidden = !photoCaption;
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === photos.length - 1;
  };

  photos.forEach((photo, index) => {
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "photo-viewer__trigger";
    trigger.setAttribute("aria-label", `Agrandir la photo : ${photo.alt || "photo"}`);
    photo.before(trigger);
    trigger.append(photo);

    trigger.addEventListener("click", () => {
      activeTrigger = trigger;
      showPhoto(index);
      dialog.showModal();
    });
  });

  previousButton.addEventListener("click", () => showPhoto(activeIndex - 1));
  nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));
  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    } else if (event.key === "ArrowLeft" && activeIndex > 0) {
      event.preventDefault();
      showPhoto(activeIndex - 1);
    } else if (event.key === "ArrowRight" && activeIndex < photos.length - 1) {
      event.preventDefault();
      showPhoto(activeIndex + 1);
    }
  });

  dialog.addEventListener("close", () => {
    activeTrigger?.focus({ preventScroll: true });
    activeTrigger = null;
  });
}

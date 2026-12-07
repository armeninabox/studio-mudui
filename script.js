const menuButton = document.querySelector(".menu-trigger");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  const menuLinks = Array.from(siteNav.querySelectorAll("a"));

  function closeMenu() {
    siteNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }

  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) menuLinks[0].focus();
    else menuButton.focus();
  });

  document.addEventListener("click", (event) => {
    if (!menuButton.contains(event.target) && !siteNav.contains(event.target)) {
      closeMenu();
    }
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target === siteNav) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

const slides = Array.from(document.querySelectorAll(".gallery-slide"));
const previousButton = document.querySelector(".gallery-control.previous");
const nextButton = document.querySelector(".gallery-control.next");
const caption = document.querySelector(".gallery-caption");
let currentSlide = 0;

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });
  if (caption) {
    caption.textContent = slides[currentSlide].dataset.caption || "";
  }
}

if (previousButton) {
  previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
}

if (nextButton) {
  nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
});

const projectGallery = document.querySelector(".project-gallery");

if (projectGallery) {
  const projectButtons = Array.from(document.querySelectorAll(".project-image"));
  const galleryArts = Array.from(projectGallery.querySelectorAll(".gallery-art"));
  const galleryClose = projectGallery.querySelector(".gallery-close");
  const galleryPrevious = projectGallery.querySelector(".gallery-previous");
  const galleryNext = projectGallery.querySelector(".gallery-next");
  const projects = [
    { number: "0018", title: "Red's Cafe", location: "", images: ["reds-01", "reds-02", "reds-03", "reds-04", "reds-05"] },
    { number: "0520", title: "Casa 0220", location: "", images: ["project-casa", "image-three", "image-four"] },
    { number: "0010", title: "Project Three", location: "Location · 2024", images: ["image-three", "image-four", "image-one"] },
    { number: "0009", title: "Project Four", location: "Location · 2023", images: ["image-four", "image-one", "image-two"] }
  ];
  let activeProject = 0;
  let activeImage = 0;
  let activeLayer = 0;
  let isAnimating = false;
  let queuedMoves = 0;
  let transitionId = 0;
  let transitionElement;
  let transitionHandler;
  let previousTrigger;

  function updateProjectGallery() {
    const project = projects[activeProject];
    const galleryArt = galleryArts[activeLayer];
    galleryArt.className = `gallery-art ${project.images[activeImage]} slide-${activeImage} is-current`;
    galleryArt.setAttribute("aria-label", `${project.title}, image ${activeImage + 1}`);
    galleryArt.setAttribute("aria-hidden", "false");
  }

  function resetGalleryMotion() {
    transitionId += 1;
    if (transitionElement && transitionHandler) {
      transitionElement.removeEventListener("transitionend", transitionHandler);
    }
    transitionElement = undefined;
    transitionHandler = undefined;
    isAnimating = false;
    queuedMoves = 0;
    activeLayer = 0;
    galleryArts.forEach((galleryArt) => {
      galleryArt.style.transition = "none";
      galleryArt.className = "gallery-art";
      galleryArt.removeAttribute("aria-label");
      galleryArt.setAttribute("aria-hidden", "true");
      galleryArt.style.removeProperty("--slide-start");
      galleryArt.style.removeProperty("--slide-end");
    });
    void galleryArts[0].offsetWidth;
    galleryArts.forEach((galleryArt) => {
      galleryArt.style.removeProperty("transition");
    });
  }

  function showGalleryImage(direction) {
    if (isAnimating) {
      queuedMoves += direction;
      return;
    }

    const project = projects[activeProject];
    const nextImage = (activeImage + project.images.length + direction) % project.images.length;
    const outgoing = galleryArts[activeLayer];
    const incomingLayer = 1 - activeLayer;
    const incoming = galleryArts[incomingLayer];
    incoming.className = `gallery-art ${project.images[nextImage]} slide-${nextImage} is-entering`;
    incoming.setAttribute("aria-label", `${project.title}, image ${nextImage + 1}`);
    incoming.setAttribute("aria-hidden", "true");
    incoming.style.setProperty("--slide-start", direction > 0 ? "100%" : "-100%");
    outgoing.style.setProperty("--slide-end", direction > 0 ? "-100%" : "100%");
    void incoming.offsetWidth;
    incoming.classList.remove("is-entering");
    incoming.classList.add("is-current");
    incoming.setAttribute("aria-hidden", "false");
    outgoing.classList.remove("is-current");
    outgoing.classList.add("is-leaving");
    outgoing.setAttribute("aria-hidden", "true");
    activeImage = nextImage;
    isAnimating = true;
    const currentTransitionId = ++transitionId;

    transitionElement = incoming;
    transitionHandler = (event) => {
      if (event.propertyName !== "transform") return;
      incoming.removeEventListener("transitionend", transitionHandler);
      if (currentTransitionId !== transitionId) return;

      outgoing.className = "gallery-art";
      outgoing.removeAttribute("aria-label");
      outgoing.style.removeProperty("--slide-end");
      incoming.style.removeProperty("--slide-start");
      activeLayer = incomingLayer;
      isAnimating = false;
      transitionElement = undefined;
      transitionHandler = undefined;

      if (queuedMoves !== 0) {
        const queuedDirection = Math.sign(queuedMoves);
        queuedMoves -= queuedDirection;
        showGalleryImage(queuedDirection);
      }
    };
    incoming.addEventListener("transitionend", transitionHandler);
  }

  projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      resetGalleryMotion();
      activeProject = Number(button.dataset.project);
      activeImage = 0;
      previousTrigger = button;
      updateProjectGallery();
      document.body.classList.add("gallery-open");
      projectGallery.showModal();
    });
  });

  galleryClose.addEventListener("click", () => projectGallery.close());
  galleryPrevious.addEventListener("click", () => showGalleryImage(-1));
  galleryNext.addEventListener("click", () => showGalleryImage(1));

  projectGallery.addEventListener("close", () => {
    resetGalleryMotion();
    document.body.classList.remove("gallery-open");
    previousTrigger?.focus();
  });

  projectGallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showGalleryImage(-1);
    if (event.key === "ArrowRight") showGalleryImage(1);
  });
}

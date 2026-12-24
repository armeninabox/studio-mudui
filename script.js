const wordmarkFontPromise = document.fonts?.load('500 22px "Bodoni Moda"');

if (wordmarkFontPromise) {
  wordmarkFontPromise.then(
    (loadedFonts) => {
      if (loadedFonts.length === 0) {
        console.error("Bodoni Moda did not load; using the fallback font.");
      }
      document.documentElement.classList.remove("font-loading");
    },
    (error) => {
      console.error("Unable to load Bodoni Moda.", error);
      document.documentElement.classList.remove("font-loading");
    }
  );
} else {
  document.documentElement.classList.remove("font-loading");
}

const menuButtons = Array.from(document.querySelectorAll(".menu-trigger"));

function updateGalleryMenuState() {
  const projectGallery = document.querySelector(".project-gallery");
  if (!projectGallery) return;
  projectGallery.classList.toggle("menu-open", Boolean(projectGallery.querySelector(".site-nav.is-open")));
}

menuButtons.forEach((menuButton) => {
  const siteNav = document.getElementById(menuButton.getAttribute("aria-controls"));
  if (!siteNav) return;
  const menuLinks = Array.from(siteNav.querySelectorAll("a"));

  function closeMenu(restoreFocus = true) {
    siteNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    const anotherMenuIsOpen = menuButtons.some((button) => {
      const controlledNav = document.getElementById(button.getAttribute("aria-controls"));
      return controlledNav?.classList.contains("is-open");
    });
    document.body.classList.toggle("menu-open", anotherMenuIsOpen);
    updateGalleryMenuState();
    if (restoreFocus) menuButton.focus();
  }

  menuButton.addEventListener("click", () => {
    const isOpen = !siteNav.classList.contains("is-open");
    menuButtons.forEach((otherButton) => {
      if (otherButton === menuButton) return;
      const otherNav = document.getElementById(otherButton.getAttribute("aria-controls"));
      otherNav?.classList.remove("is-open");
      otherButton.setAttribute("aria-expanded", "false");
    });
    siteNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    updateGalleryMenuState();
    if (isOpen) menuLinks[0].focus();
    else menuButton.focus();
  });

  document.addEventListener("click", (event) => {
    if (!menuButton.contains(event.target) && !siteNav.contains(event.target)) {
      closeMenu(false);
    }
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target === siteNav) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      event.preventDefault();
      event.stopPropagation();
      closeMenu();
    }
  });
});

const slides = Array.from(document.querySelectorAll(".gallery-slide"));
const previousButton = document.querySelector(".gallery-control.previous");
const nextButton = document.querySelector(".gallery-control.next");
let currentSlide = 0;
let slideTimer;
const slideInterval = 5 * 60 * 1000;

function scheduleNextSlide() {
  window.clearTimeout(slideTimer);
  if (slides.length > 1) {
    slideTimer = window.setTimeout(() => showSlide(currentSlide + 1), slideInterval);
  }
}

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });
  scheduleNextSlide();
}

if (previousButton) {
  previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
}

if (nextButton) {
  nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
}

scheduleNextSlide();

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
});

const projectGallery = document.querySelector(".project-gallery");

if (projectGallery) {
  const projectButtons = Array.from(document.querySelectorAll(".project-image"));
  const galleryArts = Array.from(projectGallery.querySelectorAll(".gallery-art"));
  const galleryImagePanel = projectGallery.querySelector(".gallery-image-panel");
  const galleryClose = projectGallery.querySelector(".gallery-close");
  const galleryNav = projectGallery.querySelector("#gallery-site-nav");
  const galleryPrevious = projectGallery.querySelector(".gallery-previous");
  const galleryNext = projectGallery.querySelector(".gallery-next");
  const projects = [
    {
      number: "0018",
      title: "Project 0018",
      images: [
        "images/0018/0018_KEY01.jpg",
        "images/0018/0018_KEY02.jpg",
        "images/0018/0018_KEY03.jpg",
        "images/0018/0018_KEY04.jpg",
        "images/0018/0018_KEY05.jpg",
        "images/0018/PLAN_0018.jpg?v=3"
      ],
      planImages: [5],
      wideImages: [4]
    },
    {
      number: "0520",
      title: "Project 0520",
      images: [
        "images/0520/0520_KEY01.jpg",
        "images/0520/0520_KEY02.jpg",
        "images/0520/0520_KEY03.jpg",
        "images/0520/0520_KEY04.jpg",
        "images/0520/0520_KEY05.jpg",
        "images/0520/0520_KEY06.jpg",
        "images/0520/0520_KEY07.jpg",
        "images/0520/0520_KEY08.jpg",
        "images/0520/0520_KEY09.jpg",
        "images/0520/PLAN_0520.jpg?v=3"
      ],
      planImages: [9],
      wideImages: []
    },
    {
      number: "7022",
      title: "Project 7022",
      images: [
        "images/7022/7022_KEY01.jpg",
        "images/7022/7022_KEY02.jpg",
        "images/7022/7022_KEY03.jpg",
        "images/7022/7022_KEY04.jpg",
        "images/7022/7022_KEY05.jpg",
        "images/7022/7022_KEY06.jpg",
        "images/7022/7022_KEY07.jpg",
        "images/7022/7022_KEY08.jpg",
        "images/7022/7022_KEY09.jpg",
        "images/7022/7022_KEY10.jpg",
        "images/7022/7022_KEY11.jpg",
        "images/7022/7022_KEY12.jpg",
        "images/7022/PLAN_7022.jpg?v=3"
      ],
      planImages: [12],
      wideImages: []
    },
    {
      number: "6322",
      title: "Project 6322",
      images: [
        "images/6322/6322_KEY01.jpg",
        "images/6322/6322_KEY02.jpg",
        "images/6322/6322_KEY03.jpg",
        "images/6322/6322_KEY04.jpg",
        "images/6322/6322_KEY05.jpg",
        "images/6322/6322_KEY06.jpg",
        "images/6322/6322_KEY07.jpg",
        "images/6322/6322_KEY08.jpg",
        "images/6322/6322_KEY09.jpg",
        "images/6322/6322_KEY10.jpg",
        "images/6322/6322_KEY11.jpg",
        "images/6322/6322_KEY12.jpg",
        "images/6322/6322_KEY13.jpg",
        "images/6322/PLAN_6322.jpg?v=4"
      ],
      planImages: [13],
      wideImages: [13]
    }
  ];
  let activeProject = 0;
  let activeImage = 0;
  let activeLayer = 0;
  let isAnimating = false;
  let queuedMoves = 0;
  let transitionId = 0;
  let transitionElement;
  let transitionHandler;
  let galleryCloseTimeout;
  let previousTrigger;

  function updateProjectGallery() {
    const project = projects[activeProject];
    const galleryArt = galleryArts[activeLayer];
    const isPlan = project.planImages.includes(activeImage);
    const isWide = project.wideImages.includes(activeImage);
    galleryArt.className = `gallery-art is-photo${isPlan ? " is-plan" : ""}${isWide ? " is-wide" : ""} is-current`;
    galleryArt.style.backgroundImage = `url("${project.images[activeImage]}")`;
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
      galleryArt.style.removeProperty("background-image");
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
    const isPlan = project.planImages.includes(nextImage);
    const isWide = project.wideImages.includes(nextImage);
    incoming.className = `gallery-art is-photo${isPlan ? " is-plan" : ""}${isWide ? " is-wide" : ""} is-entering`;
    incoming.style.backgroundImage = `url("${project.images[nextImage]}")`;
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
      outgoing.style.removeProperty("background-image");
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
      projectGallery.classList.remove("is-closing", "is-visible");
      projectGallery.showModal();
      void projectGallery.offsetWidth;
      requestAnimationFrame(() => {
        if (projectGallery.open) projectGallery.classList.add("is-visible");
      });
    });
  });

  function closeProjectGallery() {
    if (!projectGallery.open || projectGallery.classList.contains("is-closing")) return;
    projectGallery.classList.remove("is-visible");
    projectGallery.classList.add("is-closing");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      projectGallery.close();
      return;
    }
    galleryCloseTimeout = window.setTimeout(() => {
      projectGallery.close();
    }, 260);
  }

  galleryClose.addEventListener("click", closeProjectGallery);
  galleryPrevious.addEventListener("click", () => showGalleryImage(-1));
  galleryNext.addEventListener("click", () => showGalleryImage(1));

  let swipeStart;

  galleryImagePanel.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    swipeStart = { x: event.clientX, y: event.clientY };
  });

  galleryImagePanel.addEventListener("pointerup", (event) => {
    if (!swipeStart) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    showGalleryImage(deltaX < 0 ? 1 : -1);
  });

  galleryImagePanel.addEventListener("pointercancel", () => {
    swipeStart = undefined;
  });

  projectGallery.addEventListener("close", () => {
    window.clearTimeout(galleryCloseTimeout);
    galleryCloseTimeout = undefined;
    projectGallery.classList.remove("is-closing", "is-visible");
    resetGalleryMotion();
    document.body.classList.remove("gallery-open");
    previousTrigger?.focus();
  });

  projectGallery.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeProjectGallery();
  });

  projectGallery.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !galleryNav.classList.contains("is-open")) {
      event.preventDefault();
      event.stopPropagation();
      closeProjectGallery();
      return;
    }
    if (event.key === "ArrowLeft") showGalleryImage(-1);
    if (event.key === "ArrowRight") showGalleryImage(1);
  });
}

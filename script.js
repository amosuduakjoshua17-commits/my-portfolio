if (window.location.hash) {
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView();
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const menuIcon = menuToggle.querySelector("i");

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuIcon.classList.replace("fa-xmark", "fa-bars");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  if (isExpanded) {
    closeNavigation();
    return;
  }

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
  menuIcon.classList.replace("fa-bars", "fa-xmark");
  navigation.classList.add("is-open");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

const imageViewer = document.querySelector("#image-viewer");
const imageViewerContent = document.querySelector("#image-viewer-content");

document.querySelectorAll(".hero-bg, .work-media img").forEach((image) => {
  image.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    imageViewerContent.src = image.currentSrc || image.src;
    imageViewerContent.alt = image.alt;
    imageViewer.showModal();
  });
});

document.querySelector(".image-viewer-close").addEventListener("click", () => {
  imageViewer.close();
});

imageViewer.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    imageViewer.close();
  }
});

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    imageViewer.close();
  }
});
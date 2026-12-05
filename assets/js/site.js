const trailer = document.querySelector("[data-video-id]");

trailer.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const player = document.createElement("iframe");
  player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.dataset.videoId)}?autoplay=1`;
  player.title = "DEADLINE trailer";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  trailer.replaceWith(player);
  player.focus();
});

const viewer = document.querySelector(".viewer");
const screenshots = [...document.querySelectorAll(".gallery a")];
const viewerImage = viewer.querySelector(".viewer-image");
const viewerCaption = viewer.querySelector(".viewer-caption");
let activeIndex = 0;

function showScreenshot(index) {
  activeIndex = (index + screenshots.length) % screenshots.length;
  const screenshot = screenshots[activeIndex];
  viewerImage.src = screenshot.href;
  viewerImage.alt = screenshot.querySelector("img").alt;
  const caption = screenshot.querySelector(".shot-caption").firstChild.textContent.trim();
  viewerCaption.textContent = `${activeIndex + 1} / ${screenshots.length} · ${caption}`;
}

if (typeof viewer.showModal === "function") {
  screenshots.forEach((screenshot, index) => {
    screenshot.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showScreenshot(index);
      viewer.showModal();
    });
  });

  viewer.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => showScreenshot(activeIndex + Number(button.dataset.step)));
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showScreenshot(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}

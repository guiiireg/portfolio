const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function initSkillsCarousel(prefersReducedMotion) {
  const skillsTrack = document.getElementById("skills-track");
  const dragCursor = document.getElementById("drag-cursor");

  if (!skillsTrack) return;

  const slides = Array.from(skillsTrack.querySelectorAll(".skill-slide"));
  let isDown = false;
  let hasDragged = false;
  let startX = 0;
  let startScroll = 0;
  let currentScroll = skillsTrack.scrollLeft;
  let targetScroll = skillsTrack.scrollLeft;
  let velocity = 0;
  let lastClientX = 0;
  let rafId = null;

  let cursorX = -100;
  let cursorY = -100;
  let targetCursorX = -100;
  let targetCursorY = -100;
  let cursorScale = 0.8;
  let targetCursorScale = 0.8;
  let cursorVisible = false;

  const getMaxScroll = () =>
    Math.max(0, skillsTrack.scrollWidth - skillsTrack.clientWidth);

  const getSlideStep = () =>
    slides.length > 1
      ? slides[1].offsetLeft - slides[0].offsetLeft
      : skillsTrack.clientWidth;

  const snapToNearestSlide = () => {
    if (slides.length === 0) return;
    const slideStep = getSlideStep();
    if (slideStep <= 0) return;

    const projected = targetScroll + velocity * 6;
    const index = clamp(
      Math.round(projected / slideStep),
      0,
      slides.length - 1,
    );
    targetScroll = clamp(index * slideStep, 0, getMaxScroll());
  };

  

  

  

  

  

  

  

  

  

  
}

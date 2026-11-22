const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function initSkillsCarousel(prefersReducedMotion) {
  const skillsTrack = document.getElementById('skills-track');
  const dragCursor = document.getElementById('drag-cursor');

  if (!skillsTrack) return;

  const slides = Array.from(skillsTrack.querySelectorAll('.skill-slide'));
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

  const animate = () => {
    const ease = isDown ? 0.22 : 0.1;
    currentScroll += (targetScroll - currentScroll) * ease;

    if (Math.abs(targetScroll - currentScroll) < 0.2) {
      currentScroll = targetScroll;
    }

    skillsTrack.scrollLeft = currentScroll;

    if (dragCursor && !prefersReducedMotion) {
      cursorX += (targetCursorX - cursorX) * 0.2;
      cursorY += (targetCursorY - cursorY) * 0.2;
      cursorScale += (targetCursorScale - cursorScale) * 0.2;
      dragCursor.style.transform = `translate3d(${cursorX - 42}px, ${cursorY - 42}px, 0) scale(${cursorScale.toFixed(3)})`;
    }

    const stillScrolling = Math.abs(targetScroll - currentScroll) >= 0.2;
    const stillMovingCursor =
      cursorVisible &&
      (Math.abs(targetCursorX - cursorX) >= 0.2 ||
        Math.abs(targetCursorY - cursorY) >= 0.2 ||
        Math.abs(targetCursorScale - cursorScale) >= 0.005);

    if (isDown || stillScrolling || stillMovingCursor) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = null;
    }
  };

  const startLoop = () => {
    if (!rafId) {
      rafId = requestAnimationFrame(animate);
    }
  };

  skillsTrack.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    isDown = true;
    hasDragged = false;
    velocity = 0;
    startX = event.clientX;
    lastClientX = event.clientX;
    currentScroll = skillsTrack.scrollLeft;
    targetScroll = currentScroll;
    startScroll = currentScroll;
    targetCursorScale = 0.88;
    skillsTrack.classList.add('is-dragging');
    startLoop();
  });

  window.addEventListener('mousemove', (event) => {
    if (dragCursor && !prefersReducedMotion) {
      targetCursorX = event.clientX;
      targetCursorY = event.clientY;
      if (cursorVisible) startLoop();
    }

    if (!isDown) return;
    const deltaFromStart = event.clientX - startX;
    if (Math.abs(deltaFromStart) > 6) {
      hasDragged = true;
    }

    velocity = lastClientX - event.clientX;
    lastClientX = event.clientX;

    targetScroll = clamp(
      startScroll - deltaFromStart * 1.25,
      0,
      getMaxScroll(),
    );
    startLoop();
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    targetCursorScale = 1;
    skillsTrack.classList.remove('is-dragging');
    snapToNearestSlide();
    startLoop();
  });

  skillsTrack.addEventListener('click', (event) => {
    if (hasDragged) {
      event.preventDefault();
      hasDragged = false;
    }
  });

  skillsTrack.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const slideStep = getSlideStep();
    if (slideStep <= 0) return;

    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = clamp(
      Math.round(targetScroll / slideStep) + direction,
      0,
      slides.length - 1,
    );
    targetScroll = clamp(nextIndex * slideStep, 0, getMaxScroll());
    startLoop();
  });

  window.addEventListener(
    'resize',
    () => {
      snapToNearestSlide();
      startLoop();
    },
    { passive: true },
  );

  if (dragCursor && !prefersReducedMotion) {
    skillsTrack.addEventListener('mouseenter', (event) => {
      cursorVisible = true;
      cursorX = event.clientX;
      cursorY = event.clientY;
      targetCursorX = event.clientX;
      targetCursorY = event.clientY;
      targetCursorScale = 1;
      dragCursor.classList.add('is-visible');
      startLoop();
    });

    skillsTrack.addEventListener('mouseleave', () => {
      cursorVisible = false;
      targetCursorScale = 0.8;
      dragCursor.classList.remove('is-visible');
    });
  }

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    isDown = false;
    hasDragged = false;
    cursorVisible = false;
    skillsTrack.classList.remove('is-dragging');
    if (dragCursor) {
      dragCursor.classList.remove('is-visible');
    }
  });
}

"use strict";

const launcherItems = Array.from(document.querySelectorAll("[data-launcher-item]"));
const clock = document.querySelector("#clock");

function updateClock() {
  if (!clock) return;

  clock.dateTime = new Date().toISOString();
  clock.textContent = new Intl.DateTimeFormat("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function focusNearestItem(currentIndex, direction) {
  const current = launcherItems[currentIndex];
  if (!current || launcherItems.length < 2) return;

  const currentRect = current.getBoundingClientRect();
  const currentX = currentRect.left + currentRect.width / 2;
  const currentY = currentRect.top + currentRect.height / 2;
  const candidates = launcherItems
    .map((item, index) => {
      if (item === current) return null;

      const rect = item.getBoundingClientRect();
      const deltaX = rect.left + rect.width / 2 - currentX;
      const deltaY = rect.top + rect.height / 2 - currentY;
      const isInDirection = direction === "left" ? deltaX < 0
        : direction === "right" ? deltaX > 0
          : direction === "up" ? deltaY < 0
            : deltaY > 0;

      if (!isInDirection) return null;

      const primary = direction === "left" || direction === "right" ? Math.abs(deltaX) : Math.abs(deltaY);
      const secondary = direction === "left" || direction === "right" ? Math.abs(deltaY) : Math.abs(deltaX);
      return { item, index, score: primary + secondary * 2 };
    })
    .filter(Boolean)
    .sort((left, right) => left.score - right.score);

  const next = candidates[0];
  if (next) {
    next.item.focus();
    return;
  }

  const fallbackIndex = (currentIndex + (direction === "left" || direction === "up" ? -1 : 1) + launcherItems.length)
    % launcherItems.length;
  launcherItems[fallbackIndex].focus();
}

document.addEventListener("keydown", (event) => {
  const directionByKey = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
  };
  const direction = directionByKey[event.key];

  if (direction) {
    const currentIndex = launcherItems.indexOf(document.activeElement);
    event.preventDefault();
    if (currentIndex === -1) {
      launcherItems[0]?.focus();
    } else {
      focusNearestItem(currentIndex, direction);
    }
    return;
  }
});

launcherItems[0]?.focus({ preventScroll: true });
updateClock();
window.setInterval(updateClock, 30_000);

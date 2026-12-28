/* Plays an animation once, when its part of the page is first scrolled to.
   Any element with data-play-once waits with the class "waiting", then gets
   "playing". The page's own CSS says what moves. Without this file, or when
   the visitor asks for less motion, everything is simply there. */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const watcher = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace("waiting", "playing");
      watcher.unobserve(target);
    }
  }, { threshold: 0.3 });
  for (const part of document.querySelectorAll("[data-play-once]")) {
    part.classList.add("waiting");
    watcher.observe(part);
  }
}

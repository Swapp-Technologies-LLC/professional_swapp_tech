/* The looks work without this file. It only adds the triangle that wipes
   from one look to the next when a button in the swap bar is clicked. */
{
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const bar = document.querySelector(".swap-bar");
  let current = bar.querySelector("input:checked");
  bar.addEventListener("change", (event) => { current = event.target; });
  bar.addEventListener("click", (event) => {
    const radio = event.target.closest("label")?.querySelector("input");
    // event.detail is 0 when the arrow keys were used: change at once, with no wipe
    if (!radio || radio === current || !event.detail || calm.matches || !document.startViewTransition) return;
    event.preventDefault();
    current = radio;
    // Wait for the click to finish, or the browser puts the old choice back.
    setTimeout(() => document.startViewTransition(() => {
      radio.checked = true;
      radio.focus({ preventScroll: true });
    }));
  });
}

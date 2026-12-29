// The magnifying glass on the Whitherly case study. Without it, the glass rests on the smallest logo.
{
  const glass = document.querySelector('.wh-glass'), slider = glass.querySelector('input');
  const move = () => glass.style.setProperty('--p', slider.value);
  slider.addEventListener('input', move);
  glass.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const box = glass.getBoundingClientRect();
    slider.value = (e.clientX - box.left) / box.width; move();
  });
}

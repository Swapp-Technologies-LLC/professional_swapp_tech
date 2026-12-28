// The toll statement at the top of the Egalilo case study, and one roll of the logo's middle arm.
// Pick who drove: each share adds up again, and its drums roll forward to the new number.
{
  const form = document.getElementById('eg-statement');
  const tolls = [...form.querySelectorAll('fieldset')];
  const shares = [...document.querySelectorAll('.eg-shares [data-who]')];
  const news = document.getElementById('eg-news');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const dollars = cents => `$${(cents / 100).toFixed(2)}`;

  // Turn each printed digit into a drum: the digits 0 to 9, three times over.
  const makeDrum = cell => {
    const strip = document.createElement('span');
    strip.className = 'strip';
    strip.innerHTML = '0123456789'.repeat(3).replace(/\d/g, '<u>$&</u>');
    cell.replaceChildren(strip);
    const drum = { strip, at: 0 };
    // After a roll, step back to the same digit on the first turn, where nobody can see it move.
    const settle = () => { strip.classList.remove('rolls'); drum.at %= 10; strip.style.setProperty('--at', drum.at); };
    strip.addEventListener('transitionend', settle);
    drum.rollTo = digit => {
      const steps = (digit - drum.at % 10 + 10) % 10; // never backward
      if (!steps) return;
      if (drum.at + steps > 29) { settle(); void strip.offsetHeight; }
      drum.at += steps;
      strip.style.setProperty('--steps', steps);
      strip.classList.add('rolls');
      strip.style.setProperty('--at', drum.at);
      if (still.matches) settle();
    };
    return drum;
  };
  for (const share of shares) share.drums = [...share.querySelectorAll('.drums i')].map(makeDrum);

  const driverOf = toll => toll.querySelector('input:checked')?.value ?? '';

  const addUp = () => {
    for (const toll of tolls) {
      const usual = toll.dataset.start, now = driverOf(toll), line = toll.querySelector('small');
      line.dataset.first ??= line.textContent;
      toll.classList.toggle('changed', now !== usual);
      toll.classList.toggle('unmatched', !now);
      line.textContent = now === usual ? line.dataset.first : usual ? `${line.dataset.first}, driver changed` : 'Driver added by hand';
    }
    for (const share of shares) {
      const cents = tolls.filter(t => driverOf(t) === share.dataset.who).reduce((sum, t) => sum + Number(t.dataset.cents), 0);
      share.querySelector('.said').textContent = dollars(cents);
      [...String(cents).padStart(4, '0')].forEach((digit, i) => share.drums[i].rollTo(Number(digit)));
    }
  };

  form.addEventListener('change', () => {
    addUp();
    news.textContent = shares.map(s => `${s.dataset.who || 'Not assigned'} ${s.querySelector('.said').textContent}`).join(', ');
  });
  form.addEventListener('reset', () => setTimeout(() => { addUp(); news.textContent = 'Back to the first shares.'; }));
  form.addEventListener('submit', event => event.preventDefault());

  void form.offsetHeight; // draw the drums at zero first, so they roll up to the shares as the page opens
  addUp();

  const arm = document.querySelector('.eg-arm');
  const seen = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { arm.classList.add('rolls'); seen.disconnect(); }
  }, { threshold: .6 });
  seen.observe(arm.closest('svg'));
}

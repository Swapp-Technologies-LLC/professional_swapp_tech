/* Filter buttons on the Case Studies page.
   To add a filter: add a button with data-filter="word" in Case_Studies.html,
   then put the same word in data-tags on each project it should show.
   A link such as Case_Studies.html#games opens the page already filtered. */
{
  const buttons = [...document.querySelectorAll('.filters button')];
  const projects = [...document.querySelectorAll('.project[data-tags]')];
  const matches = (project, word) => word === 'all' || project.dataset.tags.split(' ').includes(word);

  function show(word) {
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === word));
    projects.forEach(p => { p.hidden = !matches(p, word); });
    // the first tile is always wide; the last one is too when it would leave a gap
    const shown = projects.filter(p => !p.hidden);
    shown.forEach((p, i) => p.classList.toggle('wide', i === 0 || (i === shown.length - 1 && i % 2 === 1)));
  }

  buttons.forEach(b => {
    b.textContent += ' (' + projects.filter(p => matches(p, b.dataset.filter)).length + ')';
    b.addEventListener('click', () => {
      show(b.dataset.filter);
      history.replaceState(null, '', '#' + b.dataset.filter);
    });
  });

  const fromLink = () => {
    const word = location.hash.slice(1);
    show(buttons.some(b => b.dataset.filter === word) ? word : 'all');
  };
  addEventListener('hashchange', fromLink);
  fromLink();
}

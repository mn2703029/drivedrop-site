// Without JavaScript all five sets of instructions remain available.
(() => {
  const choices = Array.from(document.querySelectorAll('.choices a'));
  const panels = choices.map(link => document.getElementById(link.hash.slice(1)));
  if (panels.some(panel => !panel)) return;

  function selectPackage() {
    const found = choices.findIndex(link => link.hash === location.hash);
    const active = found < 0 ? 0 : found;
    choices.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      panels[index].hidden = index !== active;
    });
  }
  for (const link of choices) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      selectPackage();
    });
  }
  window.addEventListener('hashchange', selectPackage);
  window.addEventListener('popstate', selectPackage);
  selectPackage();

  for (const button of document.querySelectorAll('.copy')) {
    const code = button.closest('.terminal').querySelector('code');
    const label = button.querySelector('span');
    let timer;
    button.hidden = false;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        label.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        label.textContent = 'Select Copy or Ctrl+C';
      }
      timer = setTimeout(() => { label.textContent = 'Copy'; }, 3000);
    });
  }
})();

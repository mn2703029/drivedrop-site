// All instructions and links work without scripting.
(() => {
  const links = [...document.querySelectorAll('.choices a')];
  const panels = links.map(a => document.getElementById(a.hash.slice(1)));
  if (panels.some(panel => !panel)) return;
  const select = () => {
    const current = Math.max(0, links.findIndex(a => a.hash === location.hash));
    links.forEach((a, i) => {
      if (current === i) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
      panels[i].hidden = current !== i;
    });
  };
  links.forEach(a => a.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    if (a.hash !== location.hash) {
      try { history.pushState(null, '', a.hash); }
      catch { location.hash = a.hash; }
    }
    select();
  }));
  addEventListener('hashchange', select);
  addEventListener('popstate', select);
  select();
  document.querySelectorAll('.copy').forEach(button => {
    button.hidden = false;
    const text = button.querySelector('span');
    const code = button.closest('.terminal').querySelector('code');
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        text.textContent = 'Copied';
      } catch {
        const selection = getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        text.textContent = 'Press Ctrl+C';
      }
      timer = setTimeout(() => { text.textContent = 'Copy commands'; }, 3000);
    });
  });
})();

/* As preferências pertencem ao jogo. Aqui cuidamos apenas da navegação. */
(() => {
  'use strict';
  const dialog = document.getElementById('oa-settings');
  const bar = dialog.querySelector('[role="tablist"]');
  const tabs = [...bar.querySelectorAll('[role="tab"]')];
  const scroller = dialog.querySelector('.oa-settings-grid');

  function activate(tab) {
    if (tab.getAttribute('aria-selected') === 'true') return;
    dialog.dispatchEvent(new Event('oa-category-change'));
    for (const item of tabs) {
      const active = item === tab;
      item.tabIndex = active ? 0 : -1;
      item.setAttribute('aria-selected', String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
    scroller.scrollTop = 0;
    tab.focus({preventScroll:true});
  }

  tabs.forEach(tab => tab.addEventListener('click', () => activate(tab)));
  bar.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const i = tabs.indexOf(event.target);
    if (i < 0) return;
    const columns = tabs.findIndex(t => t.offsetTop > tabs[0].offsetTop);
    const destinations = {Home:0, End:tabs.length - 1, ArrowLeft:i - 1, ArrowRight:i + 1};
    if (columns > 0) {
      destinations.ArrowUp = i - columns;
      destinations.ArrowDown = i + columns;
    }
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    activate(tabs[(destinations[event.key] + tabs.length) % tabs.length]);
  });
})();

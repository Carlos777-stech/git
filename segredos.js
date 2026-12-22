// As estrelas já desenhadas no menu escondem duas brincadeiras cosméticas.
(() => {
  'use strict';
  const root = document.getElementById('orbital-aviary');
  const area = document.getElementById('oa-mascot-area');
  const track = document.getElementById('oa-mascot-track');
  const menu = document.getElementById('oa-main-menu');
  const mascot = document.getElementById('oa-mascot');
  if (!root || !area || !track || !menu || !mascot) return;

  function make(tag, className, parent) {
    const node = document.createElement(tag);
    node.className = className;
    node.setAttribute('aria-hidden', 'true');
    parent.append(node);
    return node;
  }
  const shades = make('div', 'oa-shades', track);
  const frame = make('div', 'oa-shades-frame', shades);
  make('i', 'oa-lenses', frame);
  shades.hidden = true;
  const parade = make('div', 'oa-parade', area);
  parade.hidden = true;
  for (let i = 0; i < 3; i++) {
    const bird = make('img', 'oa-little-bird', parade);
    bird.alt = '';
    bird.src = mascot.src;
    bird.draggable = false;
  }

  function star(selector, label, action) {
    const span = area.querySelector(selector);
    if (!span) return;
    const button = document.createElement('button');
    button.className = span.className;
    button.type = 'button';
    button.textContent = span.textContent;
    button.setAttribute('aria-label', label);
    span.replaceWith(button);
    button.addEventListener('click', action);
    return button;
  }
  const left = star('.oa-fs-one', 'Óculos de sol do Senhor Cachecol', () => {
    shades.hidden = !shades.hidden;
    left.setAttribute('aria-pressed', String(!shades.hidden));
  });
  left?.setAttribute('aria-pressed', 'false');
  let timer;
  star('.oa-fs-two', 'Desfile dos mini Cachecóis', () => {
    if (!parade.hidden) return;
    parade.hidden = false;
    timer = setTimeout(() => { parade.hidden = true; }, 4800);
  });
  // Acessórios só duram até a próxima interação com o mascote ou saída do menu.
  function resetGlasses() {
    shades.hidden = true;
    left?.setAttribute('aria-pressed', 'false');
  }
  const watcher = new MutationObserver(() => {
    if (menu.hidden || root.dataset.screen !== 'menu') {
      clearTimeout(timer);
      parade.hidden = true;
      resetGlasses();
    }
  });
  watcher.observe(root, {attributes:true, attributeFilter:['data-screen']});
  track.addEventListener('pointerdown', resetGlasses);
  track.addEventListener('keydown', e => {
    if (['Enter','Space','KeyP','KeyG','KeyB','KeyD'].includes(e.code)) resetGlasses();
  });
})();

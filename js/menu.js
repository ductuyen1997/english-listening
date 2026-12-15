// Phones only: the lesson list is a menu that slides in from the left (see the max-width: 860px rules in styles.css).
'use strict';

App.menu = (() => {
  const { $ } = App.dom;
  const phone = matchMedia('(max-width: 860px)');
  const root = document.documentElement;

  const isOpen = () => root.classList.contains('nav-open');

  function open() {
    if (!phone.matches) return;
    root.classList.add('nav-open');
    $('scrim').hidden = false;
    $('burger').setAttribute('aria-expanded', 'true');
    const current = document.querySelector('#nav [aria-current="true"]');
    if (current) current.scrollIntoView({ block: 'center' });
    setTimeout(() => $('navclose').focus(), 50);
  }
  function close() {
    if (!isOpen()) return;
    root.classList.remove('nav-open');
    $('scrim').hidden = true;
    $('burger').setAttribute('aria-expanded', 'false');
    if (document.activeElement && $('nav').contains(document.activeElement)) $('burger').focus({ preventScroll: true });
  }
  const toggle = () => isOpen() ? close() : open();

  function init() {
    $('scrim').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    if (phone.addEventListener) phone.addEventListener('change', () => { if (!phone.matches) close(); });
  }

  return { init, close, toggle };
})();

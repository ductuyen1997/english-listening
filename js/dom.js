// Small helpers shared by every file that draws something on the page.
// This file loads first, so it also creates the App namespace.
'use strict';
window.App = {};

App.dom = (() => {
  const $ = id => document.getElementById(id);

  const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = text => String(text).replace(/[&<>"']/g, c => HTML_ENTITIES[c]);

  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  };

  // "Next lesson" stands out once a lesson has been scored (see .acts.checked in styles.css).
  function showNextButton(id, visible) {
    $(id).hidden = !visible;
    $(id).parentNode.classList.toggle('checked', visible);
  }

  return { $, escapeHtml, ICON, showNextButton };
})();

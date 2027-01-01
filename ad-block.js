/* Capy DOM layout helper: collapses compact promotional panels in the page shell */
(function () {
  'use strict';
  if (window.__capyLayoutHelper) return;
  window.__capyLayoutHelper = true;

  var MARKERS = ['广告', 'Advertisement', 'Sponsored'];
  var MARK = 'data-capy-layout';
  var MAX_H = 240;
  var INPUT_SEL = 'textarea, input, [contenteditable], form';
  var SKIP = 'html,body,#root,main,nav,aside,header,footer';

  function isMarker(text) {
    var t = (text || '').replace(/\s+/g, ' ').trim();
    return t.length > 0 && t.length <= 12 && MARKERS.indexOf(t) >= 0;
  }

  function panelOf(markerEl) {
    var el = markerEl.parentElement;
    var depth = 0;
    while (el && depth < 8) {
      if (el.matches(SKIP)) return null;
      if (el.querySelector(INPUT_SEL)) return null;
      var h = el.getBoundingClientRect().height;
      if (h >= 24 && h <= MAX_H && el.querySelector('a[href^="http"], a[target="_blank"]')) return el;
      el = el.parentElement;
      depth++;
    }
    return null;
  }

  function collapse(el) {
    if (el.hasAttribute(MARK)) return;
    el.setAttribute(MARK, '1');
    el.style.setProperty('display', 'none', 'important');
    el.style.setProperty('margin', '0', 'important');
    el.style.setProperty('padding', '0', 'important');
  }

  function sweep(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var all = scope.querySelectorAll('span,div,p,small,em,strong,button');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.childElementCount) continue;
      if (!isMarker(el.textContent)) continue;
      var panel = panelOf(el);
      if (panel) collapse(panel);
    }
  }

  var timer = null;
  function schedule(root) {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      try { sweep(root); } catch (e) {}
    }, 120);
  }

  function start() {
    try { sweep(); } catch (e) {}
    var ob = new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        if (ms[i].type === 'childList' && ms[i].addedNodes.length) { schedule(); return; }
      }
    });
    ob.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

/**
 * Backend/source-code view helpers.
 * Purely decorative — never reads geometry from real content to
 * decide layout, only to size a background gutter, so it cannot
 * shift or resize anything on the page.
 */
(function () {
  'use strict';

  /* ── Line-number gutter, like a real editor's left column ── */
  function buildGutter() {
    const gutter = document.getElementById('codeGutter');
    if (!gutter) return;
    const lineHeight = 18;
    const docHeight = document.documentElement.scrollHeight;
    const count = Math.ceil(docHeight / lineHeight) + 5;
    gutter.style.height = docHeight + 'px';
    let html = '';
    for (let i = 1; i <= count; i++) html += i + '<br>';
    gutter.innerHTML = html;
  }

  /* ── Code chips: small tag/attribute labels placed next to real
     elements, generated from their actual tag name + attributes
     so the label always matches the live markup. ── */
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function buildChip(tagName, attrs, placement, peek) {
    const cls = 'code-chip code-chip--' + placement + (peek ? ' code-chip--peek' : '');
    const chip = el('span', cls);
    chip.setAttribute('aria-hidden', 'true');
    chip.appendChild(el('span', 'p', '<'));
    chip.appendChild(el('span', 'tg', tagName));
    Object.keys(attrs).forEach((name) => {
      const value = attrs[name];
      if (!value) return;
      chip.appendChild(document.createTextNode(' '));
      chip.appendChild(el('span', 'at', name));
      chip.appendChild(el('span', 'p', '='));
      chip.appendChild(el('span', 'sv', '"' + value + '"'));
    });
    chip.appendChild(el('span', 'p', '>'));
    return chip;
  }

  function annotate(target, tagName, attrs, placement, peek) {
    if (target.dataset.annotated) return;
    if (getComputedStyle(target).position === 'static') {
      target.style.position = 'relative';
    }
    target.dataset.annotated = 'true';
    target.appendChild(buildChip(tagName, attrs, placement, peek));
  }

  const ANNOTATIONS = [
    { sel: '.nav-logo a', tag: 'a', place: 'below',
      attrs: (n) => ({ href: n.getAttribute('href') }) },
    /* nav links and filter buttons sit close together — an always-on
       chip per element would overlap its neighbors, so these reveal
       on hover instead (see .code-chip--peek). */
    { sel: '.nav-links a', tag: 'a', place: 'below', peek: true,
      attrs: (n) => ({ href: n.getAttribute('href') }) },
    { sel: '.btn', tag: 'button', place: 'below', peek: true,
      attrs: (n) => ({ onclick: n.getAttribute('onclick') }) },
    { sel: '.hero-label span', tag: 'span', place: 'right', attrs: () => ({}) },
    { sel: '.hero-label strong', tag: 'strong', place: 'right', attrs: () => ({}) },
    { sel: '.hero-year', tag: 'span', place: 'below', attrs: () => ({ class: 'hero-year' }) },
    { sel: '.footer-copy', tag: 'p', place: 'above', attrs: () => ({ class: 'footer-copy' }) },
    { sel: '.footer-links a', tag: 'a', place: 'above-end',
      attrs: (n) => ({ href: (n.getAttribute('href') || '').replace(/^https?:\/\/(www\.)?/, '').slice(0, 26) }) },
    { sel: '.tile-meta', tag: 'div', place: 'corner', attrs: () => ({ class: 'tile-meta' }) },
  ];

  function buildAnnotations() {
    ANNOTATIONS.forEach(({ sel, tag, attrs, place, peek }) => {
      document.querySelectorAll(sel).forEach((node) => annotate(node, tag, attrs(node), place, peek));
    });
  }

  function init() {
    buildAnnotations();
    buildGutter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildGutter, 150);
  }, { passive: true });

  window.addEventListener('load', buildGutter);
})();

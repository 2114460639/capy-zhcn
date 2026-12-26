(() => {
  const out = [];
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const t = (n.nodeValue || '').trim();
    if (!t || t.length < 3 || !/[A-Za-z]/.test(t)) continue;
    const p = n.parentElement;
    if (!p) continue;
    if (p.closest('pre,code,kbd,samp,textarea,input,[contenteditable],[role=textbox],.cm-editor,.monaco-editor,.xterm')) continue;
    const r = p.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const key = t + '|' + p.tagName;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      t,
      tag: p.tagName,
      role: p.getAttribute('role') || '',
      chrome: !!p.closest('button,[role=button],nav,header,aside,footer,label,h1,h2,h3,h4,h5,h6,a[href],[role=menuitem],[role=tab],[role=option],[role=switch],[role=checkbox]'),
      cls: String(p.className || '').slice(0, 50)
    });
  }
  return JSON.stringify({ loaded: !!window.__capyZhLoaded, count: out.length, items: out.slice(0, 400) });
})()

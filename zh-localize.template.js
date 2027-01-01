/* Capy 简体中文界面翻译层（运行时 DOM 翻译，不改动应用逻辑） */
(function () {
  'use strict';
  if (window.__capyZhLoaded) return;
  window.__capyZhLoaded = true;

  var DICT = __DICT__;

  // 这些区域里的文本一律不碰：代码、终端、输入框、富文本正文、diff
  var SKIP_SEL = [
    'pre', 'code', 'kbd', 'samp', 'textarea', 'input',
    '[contenteditable]', '[contenteditable=""]', '[contenteditable="true"]', '[contenteditable="plaintext-only"]',
    '[role="textbox"]', '[data-zh-skip]',
    '.cm-editor', '.cm-content', '.monaco-editor', '.xterm', '.xterm-screen',
    '[class*="markdown"]', '[class*="prose"]', '[class*="monaco"]', '[class*="ghostty"]',
    '[data-testid*="diff"]', '[class*="diff-view"]'
  ].join(', ');

  // 只有落在这些“外壳”元素里的文本才翻译，用户内容区（多为普通 div）天然被排除
  var CHROME_SEL = [
    'button', '[role="button"]', '[role="menuitem"]', '[role="menuitemradio"]', '[role="menuitemcheckbox"]',
    '[role="option"]', '[role="tab"]', '[role="switch"]', '[role="checkbox"]', '[role="radio"]',
    '[role="heading"]', '[role="menu"]', '[role="listbox"]', '[role="tooltip"]', '[role="status"]',
    '[role="alert"]', '[role="dialog"]', '[role="alertdialog"]', '[role="link"]', '[role="tablist"]',
    '[role="toolbar"]', '[role="navigation"]', '[role="banner"]', '[role="contentinfo"]',
    'label', 'legend', 'summary', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'th', 'caption',
    'nav', 'header', 'footer', 'aside', 'option', 'optgroup', 'a[href]',
    '[data-zh-safe]'
  ].join(', ');

  var ATTRS = ['placeholder', 'aria-placeholder', 'aria-label', 'title'];

  // 带动态后缀的属性文案（如 aria-label="Tasks · 3"），只替换固定前缀
  var ATTR_PREFIX = [
    ['Earlier plan · ', '之前的计划 · '],
    ['Tasks · ', '任务 · '],
    ['Threads · ', '会话 · ']
  ];

  // 这些文案出现在普通 div/span 里（不在 CHROME_SEL 语义元素内），但确属界面文案
  var SAFE_ANYWHERE = [
    'Captains', 'Threads', 'New thread', 'New Captain', 'Projects', 'Settings',
    'Finish setting up', 'Search models', 'Add to favorites', 'Featured',
    'Reasoning', 'Context', 'Input per 1M', 'Output per 1M', 'By provider',
    'Runs a crew of threads for you', 'Start without a project', 'Create a Captain',
    'Ask anything', ', / for commands, @ for context'
  ];

  function lookup(text) {
    if (!text) return '';
    if (Object.prototype.hasOwnProperty.call(DICT, text)) return DICT[text];
    var collapsed = text.replace(/\s+/g, ' ').trim();
    if (Object.prototype.hasOwnProperty.call(DICT, collapsed)) return DICT[collapsed];
    // 应用常在动态拼接的句尾附加标点，精确匹配失败时去掉尾部标点再试一次
    var stripped = collapsed.replace(/[.,;:!?、，。；：]+$/, '').trim();
    if (stripped && stripped !== collapsed && Object.prototype.hasOwnProperty.call(DICT, stripped)) {
      return DICT[stripped];
    }
    return '';
  }

  // 活动汇总标签（如 "Edited files, ran scripts"）首字母会被应用大写，词典键统一用小写
  function decap(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  }

  function lookupLoose(text) {
    return lookup(text) || lookup(decap(text));
  }

  function trInner(s) {
    var z = lookup(s);
    return z || s;
  }

  // "4m 26s" / "1h 2m" 这类耗时片段转中文
  function timeZh(s) {
    var m = s.match(/^(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?\s*(?:(\d+)\s*s)?$/i);
    if (!m || (!m[1] && !m[2] && !m[3])) return '';
    return (m[1] ? m[1] + ' 小时' : '') + (m[2] ? m[2] + ' 分' : '') + (m[3] ? m[3] + ' 秒' : '');
  }

  var MONTHS = {
    Jan: '1月', Feb: '2月', Mar: '3月', Apr: '4月', May: '5月', Jun: '6月',
    Jul: '7月', Aug: '8月', Sep: '9月', Oct: '10月', Nov: '11月', Dec: '12月'
  };
  var WEEKDAYS = {
    Monday: '周一', Tuesday: '周二', Wednesday: '周三', Thursday: '周四',
    Friday: '周五', Saturday: '周六', Sunday: '周日'
  };
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  // 带变量的界面文案：回调里可以对捕获组继续查词典
  var DYNAMIC_FN = [
    [/^Edit shortcut for (.+)$/, function (m) { return '编辑快捷键：' + trInner(m[1]); }],
    [/^Actions for (.+)$/, function (m) { return '操作：' + trInner(m[1]); }],
    [/^Threads from (.+), (Desktop app|Slack)$/, function (m) {
      return '来自' + trInner(m[1]) + '的会话（' + trInner(m[2]) + '）';
    }],
    [/^(Mentioned you|Failed|Pull request merged|Review finished), (Desktop app|Slack)$/, function (m) {
      return trInner(m[1]) + '（' + trInner(m[2]) + '）';
    }],
    [/^Sort by (.+), (ascending|descending)$/, function (m) {
      return '按' + trInner(m[1]) + (m[2] === 'ascending' ? '升序' : '降序') + '排序';
    }],
    [/^Reorder (.+)$/, function (m) { return '重新排序：' + trInner(m[1]); }],
    [/^(.+) actions$/, function (m) { return trInner(m[1]) + '操作'; }],
    [/^Copy (.+) URL$/, function (m) { return '复制' + trInner(m[1]) + ' URL'; }],
    [/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([A-Z][a-z]{2}) (\d{1,2}), (\d{4}) \(([^)]+)\), (\d+) touches?$/, function (m) {
      return WEEKDAYS[m[1]] + '，' + m[4] + '年' + MONTHS[m[2]] + m[3] + '日（' + m[5] + '），' + m[6] + ' 次触达';
    }],
    [/^([A-Z][a-z]{2}) (\d{1,2}), (\d{1,2}):(\d{2}) (AM|PM)$/, function (m) {
      var h = parseInt(m[3], 10) % 12;
      if (m[5] === 'PM') h += 12;
      return MONTHS[m[1]] + m[2] + '日 ' + pad2(h) + ':' + m[4];
    }],
    [/^([A-Z][a-z]{2}) (\d{1,2}) – ([A-Z][a-z]{2}) (\d{1,2})$/, function (m) {
      return MONTHS[m[1]] + m[2] + '日 – ' + MONTHS[m[3]] + m[4] + '日';
    }],
    [/^([A-Z][a-z]{2}) (\d{4})$/, function (m) { return m[2] + '年' + MONTHS[m[1]]; }],
    [/^([\d.]+)(h)? vs last period$/, function (m) {
      return m[1] + (m[2] ? ' 小时' : '') + '（对比上一周期）';
    }],
    [/^Everyone at (.+)['’]s workspace$/, function (m) {
      return trInner(m[1]) + ' 工作区内的所有人';
    }],
    [/^Use (.+)$/, function (m) {
      var inner = trInner(m[1]);
      if (inner === m[1]) return '';
      return '使用「' + inner + '」';
    }],
    [/^Worked for (.+)$/, function (m) {
      return '工作了 ' + (timeZh(m[1]) || m[1]);
    }],
    [/^Ran for (.+)$/, function (m) {
      return '运行了 ' + (timeZh(m[1]) || m[1]);
    }],
    [/^Access on (.+)$/, function (m) {
      return '对 ' + m[1] + ' 的访问权限';
    }],
    [/^Device grants for (.+?) live in its settings\. Everything runs under your local git identity$/, function (m) {
      return m[1] + ' 的设备授权位于其设置中。所有操作都以你的本地 git 身份运行。';
    }],
    [/^Serves models nothing else serves, except (.+) models$/, function (m) {
      return '提供其他来源没有的模型（' + m[1] + ' 模型除外）';
    }],
    [/^Sort by (.+)$/, function (m) {
      var inner = trInner(m[1]);
      return inner === m[1] ? '' : '按' + inner + '排序';
    }]
  ];

  // 动态拼接的文案：正则匹配后替换，$1 等取自原文
  var DYNAMIC = [
    [/^(\d+)\s*(?:s|sec|secs|seconds?)$/i, '$1 秒'],
    [/^(\d+)\s*(?:m|min|mins|minutes?)$/i, '$1 分钟'],
    [/^(\d+)\s*(?:h|hr|hrs|hours?)$/i, '$1 小时'],
    [/^(\d+)\s*(?:d|days?)$/i, '$1 天'],
    [/^(\d+)\s*threads?$/i, '$1 个会话'],
    [/^(\d+)\s*files?$/i, '$1 个文件'],
    [/^(\d+)\s*selected$/i, '已选 $1 项'],
    [/^(\d+)\s*left$/i, '还剩 $1 项'],
    [/^(\d+)\s*of\s*(\d+)$/i, '$1 / $2'],
    [/^(\d+)\s*s\s*ago$/i, '$1 秒前'],
    [/^(\d+)\s*m\s*ago$/i, '$1 分钟前'],
    [/^(\d+)\s*h\s*ago$/i, '$1 小时前'],
    [/^(\d+)\s*d\s*ago$/i, '$1 天前'],
    [/^(\d+)\s*w\s*ago$/i, '$1 周前'],
    [/^(\d+)\s*mo\s*ago$/i, '$1 个月前'],
    [/^(\d+)\s*y\s*ago$/i, '$1 年前'],
    [/^(\d+)\s*active members?$/i, '$1 位活跃成员'],
    [/^(\d+)\s*of\s*(\d+)\s*GB$/i, '$1 / $2 GB'],
    [/^Email a receipt to (\S+) after each payment$/i, '每次付款后向 $1 发送收据'],
    [/^(\d+)\s*more to unlock$/i, '还需 $1 位即可解锁'],
    [/^(\d+)\s*touches? in (\d+) days$/i, '$2 天内 $1 次触达']
  ];

  function translateText(node) {
    var raw = node.nodeValue;
    if (!raw) return;
    var lead = raw.match(/^\s*/)[0];
    var trail = raw.match(/\s*$/)[0];
    var core = raw.slice(lead.length, raw.length - trail.length);
    if (!core) return;
    var parent0 = node.parentNode;
    var zh = lookupLoose(core);
    var viaDynamic = false;
    if (!zh) {
      for (var di = 0; di < DYNAMIC.length; di++) {
        if (DYNAMIC[di][0].test(core)) { zh = core.replace(DYNAMIC[di][0], DYNAMIC[di][1]); viaDynamic = true; break; }
      }
    }
    if (!zh) {
      for (var fi = 0; fi < DYNAMIC_FN.length; fi++) {
        var fm = core.match(DYNAMIC_FN[fi][0]);
        if (fm) { zh = DYNAMIC_FN[fi][1](fm); viaDynamic = true; break; }
      }
    }
    // 文案被拆成相邻两个节点（如 "Clone onto this " + "PC"）时，合并后再查词典
    var joinSib = null;
    if (!zh) {
      var sib = node.nextSibling;
      if (!sib && parent0 && parent0.nodeType === 1) sib = parent0.nextElementSibling;
      if (sib && sib.nodeType === 3) {
        var z2 = lookupLoose((core + ' ' + sib.nodeValue).replace(/\s+/g, ' ').trim());
        if (z2) { zh = z2; viaDynamic = true; joinSib = sib; }
      } else if (sib && sib.nodeType === 1 && !sib.querySelector('*')) {
        var z3 = lookupLoose((core + ' ' + sib.textContent).replace(/\s+/g, ' ').trim());
        if (z3) { zh = z3; viaDynamic = true; joinSib = sib; }
      }
    }
    if (!zh || zh === core) return;
    var parent = node.parentNode;
    if (!parent || parent.nodeType !== 1) return;
    if (parent.closest(SKIP_SEL)) return;
    // 设置页没有用户内容，整页文案都按界面处理
    var inSettings = /^\/settings(\/|$)/.test(location.pathname);
    if (!parent.closest(CHROME_SEL) && !viaDynamic && !inSettings && SAFE_ANYWHERE.indexOf(core) < 0) return;
    node.nodeValue = lead + zh + trail;
    if (joinSib) {
      if (joinSib.nodeType === 3) joinSib.nodeValue = '';
      else joinSib.textContent = '';
    }
  }

  function translateAttr(el, name) {
    if (!el || el.nodeType !== 1 || !el.hasAttribute(name)) return;
    var raw = el.getAttribute(name);
    if (!raw) return;
    var zh = lookup(raw);
    if (!zh) {
      for (var pi = 0; pi < ATTR_PREFIX.length; pi++) {
        if (raw.indexOf(ATTR_PREFIX[pi][0]) === 0) {
          zh = ATTR_PREFIX[pi][1] + raw.slice(ATTR_PREFIX[pi][0].length);
          break;
        }
      }
    }
    if (!zh) {
      for (var fi = 0; fi < DYNAMIC_FN.length; fi++) {
        var fm = raw.match(DYNAMIC_FN[fi][0]);
        if (fm) { zh = DYNAMIC_FN[fi][1](fm); break; }
      }
    }
    if (!zh || zh === raw) return;
    var inSettings = /^\/settings(\/|$)/.test(location.pathname);
    if (name !== 'placeholder' && name !== 'aria-placeholder') {
      if (el.closest(SKIP_SEL)) return;
      if (!el.closest(CHROME_SEL) && !el.matches('input, textarea') && !inSettings) return;
    }
    el.setAttribute(name, zh);
  }

  function translateElement(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.closest(SKIP_SEL)) return;
    for (var i = 0; i < ATTRS.length; i++) translateAttr(el, ATTRS[i]);
    var attrs = el.querySelectorAll('[placeholder],[aria-placeholder],[aria-label],[title]');
    for (var j = 0; j < attrs.length; j++) {
      for (var k = 0; k < ATTRS.length; k++) translateAttr(attrs[j], ATTRS[k]);
    }
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) translateText(n);
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1) return;
    translateElement(root);
  }

  // 紧凑促销面板的布局整理：命中标记后整块收起，不占位
  function startLayout() {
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

    function bootLayout() {
      try { sweep(); } catch (e) {}
      var ob = new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          if (ms[i].type === 'childList' && ms[i].addedNodes.length) { schedule(); return; }
        }
      });
      ob.observe(document.documentElement, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootLayout, { once: true });
    else bootLayout();
  }

  function start() {
    document.documentElement.lang = 'zh-CN';
    try { startLayout(); } catch (e) {}
    // 单个节点异常不应导致整页放弃翻译，监听器必须照常挂上
    try { translateTree(document.body); } catch (e) { console.warn('[capy-zh] initial pass failed', e); }
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var added = m.addedNodes[j];
            if (added.nodeType === 1) translateTree(added);
            else if (added.nodeType === 3) translateText(added);
          }
        } else if (m.type === 'characterData') {
          translateText(m.target);
        } else if (m.type === 'attributes') {
          translateAttr(m.target, m.attributeName);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

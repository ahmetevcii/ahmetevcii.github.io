// Dil seçici: varsayılan İngilizce. Sağ üstteki düğme mevcut dili (EN/TR) gösterir,
// tıklayınca diğer dile geçer ve seçimi tarayıcıda saklar.
(function () {
  var KEY = 'lang';
  var UI = {
    'posts': 'yazılar',
    'about': 'hakkımda',
    'home': 'ana sayfa',
    '< prev': '< önceki',
    'next >': 'sonraki >',
    'About': 'Hakkımda',
    'Data Science and Analytics student': 'Veri Bilimi ve Analitiği öğrencisi',
    'Learning in public: machine learning, deep learning and HPC. Notes, projects and lessons from my journey.':
      'Herkese açık öğreniyorum: makine öğrenmesi, derin öğrenme ve HPC. Yolculuğumdan notlar, projeler ve dersler.',
    "Hi, I'm Ahmet Evci, a Data Science and Analytics student.":
      'Merhaba, ben Ahmet Evci, Veri Bilimi ve Analitiği öğrencisiyim.',
    "I use this blog to take notes and share what I learn about machine learning, deep learning and high performance computing (HPC). I'm working through CS50, deep learning courses and my own projects, and I'll write about them here.":
      'Bu blogu makine öğrenmesi, derin öğrenme ve yüksek performanslı hesaplama (HPC) hakkında öğrendiklerimi not almak ve paylaşmak için kullanıyorum. CS50, derin öğrenme kursları ve kendi projelerim üzerinde çalışıyorum; bunları burada yazacağım.'
  };
  var PARTS = [['PUBLISHED ON', 'YAYIN TARİHİ'], ['MIN READ', 'DK OKUMA'], ['TAGS:', 'ETİKETLER:']];

  function getLang() {
    var h = (location.hash || '').toLowerCase();
    if (h === '#tr' || h === '#en') return h.slice(1);
    try { var s = localStorage.getItem(KEY); if (s === 'tr' || s === 'en') return s; } catch (e) {}
    return 'en';
  }
  function saveLang(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }

  var orig = new WeakMap();
  function textNodes(root) {
    var out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function setText(node, value) {
    if (!orig.has(node)) orig.set(node, node.nodeValue);
    node.nodeValue = value;
  }
  function restore(node) { if (orig.has(node)) node.nodeValue = orig.get(node); }
  function norm(s) { return s.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim(); }

  // "English başlık / Türkçe başlık" biçimindeki başlıkları böler.
  function splitTitle(t) {
    var i = t.indexOf(' / ');
    return i < 0 ? null : { en: t.slice(0, i).trim(), tr: t.slice(i + 3).trim() };
  }

  function translateChrome(lang) {
    var nodes = textNodes(document.body);
    nodes.forEach(function (n) {
      if (n.parentNode.closest && n.parentNode.closest('#lang-toggle, #content-pane, script, style')) return;
      var base = orig.has(n) ? orig.get(n) : n.nodeValue;
      var key = norm(base);
      var v = base;
      if (lang === 'tr') {
        if (Object.prototype.hasOwnProperty.call(UI, key)) {
          v = base.replace(base.trim(), UI[key]);
        } else {
          PARTS.forEach(function (p) { v = v.split(p[0]).join(p[1]); });
        }
        var sp = splitTitle(base.trim());
        if (sp && n.parentNode.closest('h1.title, .list-entry-link')) v = base.replace(base.trim(), sp.tr);
      } else {
        var sp2 = splitTitle(base.trim());
        if (sp2 && n.parentNode.closest('h1.title, .list-entry-link')) v = base.replace(base.trim(), sp2.en);
        else v = base;
      }
      if (v !== n.nodeValue) { if (v === base) restore(n); else setText(n, v); }
    });
    // Sekme başlığı ("Ahmet Evci - English / Türkçe" biçimi)
    if (window.__origTitle === undefined) window.__origTitle = document.title.trim().replace(/\s+/g, ' ');
    var full = window.__origTitle, k = full.indexOf(' - ');
    if (k > 0) {
      var sp3 = splitTitle(full.slice(k + 3));
      if (sp3) document.title = full.slice(0, k + 3) + (lang === 'tr' ? sp3.tr : sp3.en);
    }
  }

  // Yazılardaki TR / EN bölümlerini bulur ve seçili dili gösterir.
  function isMarker(el) {
    var t = (el.textContent || '').trim();
    if (t !== 'TR' && t !== 'EN') return false;
    if (/^H[1-6]$/.test(el.tagName)) return true;
    return el.tagName === 'P' && el.children.length === 1 && el.children[0].tagName === 'STRONG';
  }
  function translatePost(lang) {
    var box = document.querySelector('#content-pane .content');
    if (!box) return;
    var kids = Array.prototype.slice.call(box.children);
    var cur = null, hasMarkers = false;
    kids.forEach(function (el) {
      el.hidden = false;
      el.removeAttribute('data-lang-hidden');
    });
    kids.forEach(function (el) {
      if (isMarker(el)) { cur = el.textContent.trim().toLowerCase(); hasMarkers = true; el.hidden = true; el.setAttribute('data-lang-hidden', '1'); return; }
      if (cur === null) {
        // İlk "[TR] | [EN]" bağlantı satırını gizle
        if (el.tagName === 'P' && /^\s*\[?TR\]?\s*\|\s*\[?EN\]?\s*$/.test(el.textContent)) { el.hidden = true; el.setAttribute('data-lang-hidden', '1'); }
        return;
      }
      if (cur !== lang) { el.hidden = true; el.setAttribute('data-lang-hidden', '1'); }
    });
    // İçindekiler: gizlenen başlıklara giden satırları da gizle
    document.querySelectorAll('#TableOfContents li').forEach(function (li) { li.hidden = false; });
    if (hasMarkers) {
      document.querySelectorAll('#TableOfContents a[href^="#"]').forEach(function (a) {
        var t = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
        if (t && t.closest('[data-lang-hidden]')) a.closest('li').hidden = true;
        else if (t && t.hidden) a.closest('li').hidden = true;
      });
    }
    var toc = document.getElementById('TableOfContents');
    if (toc) {
      var anyVisible = Array.prototype.some.call(toc.querySelectorAll('li'), function (li) { return !li.hidden; });
      var wrap = toc.closest('nav') || toc;
      wrap.hidden = !anyVisible;
    }
  }
  function translateAbout(lang) {
    var box = document.querySelector('#content-pane .content');
    if (!box) return;
    box.querySelectorAll('p').forEach(function (p) {
      if (p.children.length) return;
      var n = p.firstChild;
      if (!n || n.nodeType !== 3) return;
      var base = orig.has(n) ? orig.get(n) : n.nodeValue;
      var key = norm(base);
      if (!Object.prototype.hasOwnProperty.call(UI, key)) return;
      if (lang === 'tr') setText(n, UI[key]); else restore(n);
    });
  }

  function apply(lang, btn) {
    document.documentElement.lang = lang;
    btn.textContent = lang.toUpperCase();
    btn.setAttribute('aria-label', lang === 'en' ? 'Language: English. Switch to Türkçe' : 'Dil: Türkçe. İngilizceye geç');
    btn.title = lang === 'en' ? 'Türkçe\'ye geç' : 'Switch to English';
    translateChrome(lang);
    translatePost(lang);
    translateAbout(lang);
  }

  function init() {
    var btn = document.createElement('button');
    btn.id = 'lang-toggle';
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;top:12px;right:16px;z-index:1000;padding:4px 12px;font:600 14px/1.4 inherit;letter-spacing:.05em;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor;border-radius:999px;';
    document.body.appendChild(btn);
    var lang = getLang();
    apply(lang, btn);
    btn.addEventListener('click', function () {
      lang = lang === 'en' ? 'tr' : 'en';
      saveLang(lang);
      apply(lang, btn);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
